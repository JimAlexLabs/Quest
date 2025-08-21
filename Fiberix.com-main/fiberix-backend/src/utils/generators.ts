import { randomBytes, randomInt } from 'crypto';

/**
 * Generate a unique customer ID
 */
export function generateCustomerId(): string {
  const timestamp = Date.now().toString(36);
  const random = randomBytes(4).toString('hex');
  return `CUST-${timestamp.toUpperCase()}-${random.toUpperCase()}`;
}

/**
 * Generate a unique invoice number
 */
export function generateInvoiceNumber(): string {
  const year = new Date().getFullYear();
  const month = (new Date().getMonth() + 1).toString().padStart(2, '0');
  const random = randomInt(1000, 9999);
  return `INV-${year}${month}-${random}`;
}

/**
 * Generate a unique payment number
 */
export function generatePaymentNumber(): string {
  const timestamp = Date.now().toString(36);
  const random = randomBytes(3).toString('hex');
  return `PAY-${timestamp.toUpperCase()}-${random.toUpperCase()}`;
}

/**
 * Generate a unique ticket number
 */
export function generateTicketNumber(): string {
  const year = new Date().getFullYear();
  const random = randomInt(10000, 99999);
  return `TKT-${year}-${random}`;
}

/**
 * Generate a unique device hostname
 */
export function generateDeviceHostname(prefix: string = 'router'): string {
  const timestamp = Date.now().toString(36);
  const random = randomBytes(2).toString('hex');
  return `${prefix}-${timestamp}-${random}`;
}

/**
 * Generate a unique API key
 */
export function generateApiKey(): string {
  return randomBytes(32).toString('hex');
}

/**
 * Generate a random password
 */
export function generatePassword(length: number = 12): string {
  const charset = 'abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789!@#$%^&*';
  let password = '';
  for (let i = 0; i < length; i++) {
    password += charset.charAt(randomInt(0, charset.length - 1));
  }
  return password;
}

/**
 * Generate a unique session token
 */
export function generateSessionToken(): string {
  return randomBytes(64).toString('hex');
}

/**
 * Generate a unique provisioning token
 */
export function generateProvisioningToken(): string {
  const timestamp = Date.now().toString(36);
  const random = randomBytes(8).toString('hex');
  return `PROV-${timestamp.toUpperCase()}-${random.toUpperCase()}`;
}

/**
 * Generate a unique credit note number
 */
export function generateCreditNoteNumber(): string {
  const year = new Date().getFullYear();
  const random = randomInt(1000, 9999);
  return `CR-${year}-${random}`;
}

/**
 * Generate a unique lead ID
 */
export function generateLeadId(): string {
  const timestamp = Date.now().toString(36);
  const random = randomBytes(3).toString('hex');
  return `LEAD-${timestamp.toUpperCase()}-${random.toUpperCase()}`;
}

/**
 * Generate a unique task ID
 */
export function generateTaskId(): string {
  const timestamp = Date.now().toString(36);
  const random = randomBytes(3).toString('hex');
  return `TASK-${timestamp.toUpperCase()}-${random.toUpperCase()}`;
}

/**
 * Generate a unique document ID
 */
export function generateDocumentId(): string {
  const timestamp = Date.now().toString(36);
  const random = randomBytes(4).toString('hex');
  return `DOC-${timestamp.toUpperCase()}-${random.toUpperCase()}`;
}

/**
 * Generate a unique audit log ID
 */
export function generateAuditLogId(): string {
  const timestamp = Date.now().toString(36);
  const random = randomBytes(4).toString('hex');
  return `AUDIT-${timestamp.toUpperCase()}-${random.toUpperCase()}`;
}

/**
 * Generate a unique network site ID
 */
export function generateNetworkSiteId(): string {
  const timestamp = Date.now().toString(36);
  const random = randomBytes(3).toString('hex');
  return `SITE-${timestamp.toUpperCase()}-${random.toUpperCase()}`;
}

/**
 * Generate a unique inventory item SKU
 */
export function generateInventorySku(category: string): string {
  const timestamp = Date.now().toString(36);
  const random = randomInt(100, 999);
  return `${category.toUpperCase()}-${timestamp.toUpperCase()}-${random}`;
}

/**
 * Generate a unique supplier ID
 */
export function generateSupplierId(): string {
  const timestamp = Date.now().toString(36);
  const random = randomBytes(3).toString('hex');
  return `SUP-${timestamp.toUpperCase()}-${random.toUpperCase()}`;
}

/**
 * Generate a unique purchase order number
 */
export function generatePurchaseOrderNumber(): string {
  const year = new Date().getFullYear();
  const month = (new Date().getMonth() + 1).toString().padStart(2, '0');
  const random = randomInt(1000, 9999);
  return `PO-${year}${month}-${random}`;
}

/**
 * Generate a unique maintenance ID
 */
export function generateMaintenanceId(): string {
  const timestamp = Date.now().toString(36);
  const random = randomBytes(3).toString('hex');
  return `MAINT-${timestamp.toUpperCase()}-${random.toUpperCase()}`;
}

/**
 * Generate a unique equipment ID
 */
export function generateEquipmentId(): string {
  const timestamp = Date.now().toString(36);
  const random = randomBytes(3).toString('hex');
  return `EQ-${timestamp.toUpperCase()}-${random.toUpperCase()}`;
}

/**
 * Generate a unique interface ID
 */
export function generateInterfaceId(): string {
  const timestamp = Date.now().toString(36);
  const random = randomBytes(2).toString('hex');
  return `IF-${timestamp.toUpperCase()}-${random.toUpperCase()}`;
}

/**
 * Generate a unique command ID
 */
export function generateCommandId(): string {
  const timestamp = Date.now().toString(36);
  const random = randomBytes(3).toString('hex');
  return `CMD-${timestamp.toUpperCase()}-${random.toUpperCase()}`;
}

/**
 * Generate a unique log ID
 */
export function generateLogId(): string {
  const timestamp = Date.now().toString(36);
  const random = randomBytes(4).toString('hex');
  return `LOG-${timestamp.toUpperCase()}-${random.toUpperCase()}`;
}

/**
 * Generate a unique script ID
 */
export function generateScriptId(): string {
  const timestamp = Date.now().toString(36);
  const random = randomBytes(3).toString('hex');
  return `SCRIPT-${timestamp.toUpperCase()}-${random.toUpperCase()}`;
}

/**
 * Generate a unique permission ID
 */
export function generatePermissionId(): string {
  const timestamp = Date.now().toString(36);
  const random = randomBytes(3).toString('hex');
  return `PERM-${timestamp.toUpperCase()}-${random.toUpperCase()}`;
}

/**
 * Generate a unique role ID
 */
export function generateRoleId(): string {
  const timestamp = Date.now().toString(36);
  const random = randomBytes(3).toString('hex');
  return `ROLE-${timestamp.toUpperCase()}-${random.toUpperCase()}`;
}

/**
 * Generate a unique session ID
 */
export function generateSessionId(): string {
  const timestamp = Date.now().toString(36);
  const random = randomBytes(8).toString('hex');
  return `SESS-${timestamp.toUpperCase()}-${random.toUpperCase()}`;
}

/**
 * Generate a unique user permission ID
 */
export function generateUserPermissionId(): string {
  const timestamp = Date.now().toString(36);
  const random = randomBytes(4).toString('hex');
  return `UP-${timestamp.toUpperCase()}-${random.toUpperCase()}`;
}

/**
 * Generate a unique tariff ID
 */
export function generateTariffId(): string {
  const timestamp = Date.now().toString(36);
  const random = randomInt(100, 999);
  return `TARIFF-${timestamp.toUpperCase()}-${random}`;
}

/**
 * Generate a unique credit note ID
 */
export function generateCreditNoteId(): string {
  const timestamp = Date.now().toString(36);
  const random = randomBytes(3).toString('hex');
  return `CN-${timestamp.toUpperCase()}-${random.toUpperCase()}`;
}

/**
 * Generate a unique comment ID
 */
export function generateCommentId(): string {
  const timestamp = Date.now().toString(36);
  const random = randomBytes(3).toString('hex');
  return `COMMENT-${timestamp.toUpperCase()}-${random.toUpperCase()}`;
}

/**
 * Generate a unique update ID
 */
export function generateUpdateId(): string {
  const timestamp = Date.now().toString(36);
  const random = randomBytes(3).toString('hex');
  return `UPDATE-${timestamp.toUpperCase()}-${random.toUpperCase()}`;
}

/**
 * Generate a unique contact ID
 */
export function generateContactId(): string {
  const timestamp = Date.now().toString(36);
  const random = randomBytes(3).toString('hex');
  return `CONTACT-${timestamp.toUpperCase()}-${random.toUpperCase()}`;
}

/**
 * Generate a unique note ID
 */
export function generateNoteId(): string {
  const timestamp = Date.now().toString(36);
  const random = randomBytes(3).toString('hex');
  return `NOTE-${timestamp.toUpperCase()}-${random.toUpperCase()}`;
}

/**
 * Generate a unique document ID
 */
export function generateDocumentId(): string {
  const timestamp = Date.now().toString(36);
  const random = randomBytes(4).toString('hex');
  return `DOC-${timestamp.toUpperCase()}-${random.toUpperCase()}`;
}

// Export all generator functions
export default {
  generateCustomerId,
  generateInvoiceNumber,
  generatePaymentNumber,
  generateTicketNumber,
  generateDeviceHostname,
  generateApiKey,
  generatePassword,
  generateSessionToken,
  generateProvisioningToken,
  generateCreditNoteNumber,
  generateLeadId,
  generateTaskId,
  generateDocumentId,
  generateAuditLogId,
  generateNetworkSiteId,
  generateInventorySku,
  generateSupplierId,
  generatePurchaseOrderNumber,
  generateMaintenanceId,
  generateEquipmentId,
  generateInterfaceId,
  generateCommandId,
  generateLogId,
  generateScriptId,
  generatePermissionId,
  generateRoleId,
  generateSessionId,
  generateUserPermissionId,
  generateTariffId,
  generateCreditNoteId,
  generateCommentId,
  generateUpdateId,
  generateContactId,
  generateNoteId,
};
