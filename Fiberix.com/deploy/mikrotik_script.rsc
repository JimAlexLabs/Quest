/ip service enable api
/ip service set api port=8728

/interface wireless set [ find default-name=wlan1 ] disabled=yes
/ip hotspot profile add name=fiberix-hotspot hotspot-address=10.5.50.1 dns-name=wifi.fiberix.com login-by=http-chap,http-pap,http-cookie,http-https ssl-certificate=none http-cookie-lifetime=1d
/ip pool add name=hs-pool ranges=10.5.50.2-10.5.50.254
/ip hotspot add name=fiberix-hotspot interface=ether2 address-pool=hs-pool profile=fiberix-hotspot

/ip hotspot walled-garden add dst-host=wifi.fiberix.com action=accept
/ip hotspot profile set fiberix-hotspot login-by=http-chap,http-pap,http-cookie,http-https http-cookie-lifetime=1d html-directory=hotspot

/ip hotspot user profile add name=fiberix-user rate-limit=2M/1M idle-timeout=1h keepalive-timeout=2m session-timeout=8h

/system scheduler add name="save-config" on-event="/system backup save name=fiberix-backup" interval=1d
/system reboot 