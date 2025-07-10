import { RouterOSClient } from 'routeros-client';

export async function connectToRouter({ host, user, password }) {
  try {
    const api = new RouterOSClient({ host, user, password });
    await api.connect();
    return api;
  } catch (error) {
    throw new Error(`Failed to connect to MikroTik: ${error.message}`);
  }
}

export async function addHotspotUser(api, userData) {
  try {
    const { username, password, profile, time_limit, data_limit } = userData;
    
    // Add user to hotspot
    await api.write('/ip/hotspot/user/add', [
      '=name=' + username,
      '=password=' + password,
      '=profile=' + profile,
      '=limit-uptime=' + (time_limit || 'unlimited'),
      '=limit-bytes-total=' + (data_limit ? data_limit * 1024 * 1024 : 'unlimited')
    ]);

    return { success: true, message: 'User added to hotspot' };
  } catch (error) {
    throw new Error(`Failed to add user to hotspot: ${error.message}`);
  }
}

export async function removeHotspotUser(api, username) {
  try {
    // Find user by name
    const users = await api.read('/ip/hotspot/user/print', [
      '?name=' + username
    ]);

    if (users.length === 0) {
      throw new Error('User not found in hotspot');
    }

    // Remove user
    await api.write('/ip/hotspot/user/remove', [
      '=.id=' + users[0]['.id']
    ]);

    return { success: true, message: 'User removed from hotspot' };
  } catch (error) {
    throw new Error(`Failed to remove user from hotspot: ${error.message}`);
  }
}

export async function syncPackages(api, packages) {
  try {
    // Get existing profiles
    const existingProfiles = await api.read('/ip/hotspot/user/profile/print');
    const existingProfileNames = existingProfiles.map(p => p.name);

    for (const packageData of packages) {
      const profileName = packageData.name.replace(/\s+/g, '_');
      
      if (!existingProfileNames.includes(profileName)) {
        // Create new profile
        await api.write('/ip/hotspot/user/profile/add', [
          '=name=' + profileName,
          '=rate-limit=' + (packageData.speed_limit ? packageData.speed_limit + 'k' : 'unlimited'),
          '=session-timeout=' + (packageData.time_limit ? packageData.time_limit + 'm' : 'unlimited'),
          '=shared-users=1'
        ]);
      } else {
        // Update existing profile
        const profile = existingProfiles.find(p => p.name === profileName);
        if (profile) {
          await api.write('/ip/hotspot/user/profile/set', [
            '=.id=' + profile['.id'],
            '=rate-limit=' + (packageData.speed_limit ? packageData.speed_limit + 'k' : 'unlimited'),
            '=session-timeout=' + (packageData.time_limit ? packageData.time_limit + 'm' : 'unlimited')
          ]);
        }
      }
    }

    return { success: true, message: 'Packages synced to router' };
  } catch (error) {
    throw new Error(`Failed to sync packages: ${error.message}`);
  }
}

export async function getActiveUsers(api) {
  try {
    const activeUsers = await api.read('/ip/hotspot/active/print');
    return activeUsers.map(user => ({
      id: user['.id'],
      username: user.user,
      address: user.address,
      uptime: user.uptime,
      bytes_in: user['bytes-in'],
      bytes_out: user['bytes-out']
    }));
  } catch (error) {
    throw new Error(`Failed to get active users: ${error.message}`);
  }
}

export async function disconnectUser(api, userId) {
  try {
    await api.write('/ip/hotspot/active/remove', [
      '=.id=' + userId
    ]);
    return { success: true, message: 'User disconnected' };
  } catch (error) {
    throw new Error(`Failed to disconnect user: ${error.message}`);
  }
}

export async function getRouterInfo(api) {
  try {
    const resources = await api.read('/system/resource/print');
    const identity = await api.read('/system/identity/print');
    
    return {
      identity: identity[0]?.name || 'Unknown',
      cpu_load: resources[0]?.['cpu-load'] || 0,
      free_memory: resources[0]?.['free-memory'] || 0,
      total_memory: resources[0]?.['total-memory'] || 0,
      uptime: resources[0]?.uptime || '0s'
    };
  } catch (error) {
    throw new Error(`Failed to get router info: ${error.message}`);
  }
} 