import api from './api';
import { API_CONFIG } from '../constants/config';
import storage from './storage';
import { Platform } from 'react-native';

/**
 * Verify iOS receipt
 * @param {string} receiptDataBase64 - Base64 encoded receipt data
 * @returns {Promise<Object>} Verification result
 */
export const verifyIOSReceipt = async (receiptDataBase64) => {
  try {
    if (Platform.OS !== 'ios') {
      throw new Error('iOS receipt verification only available on iOS');
    }

    if (!receiptDataBase64) {
      throw new Error('Receipt data is required');
    }

    // Make API call
    const { data } = await api.post(API_CONFIG.ENDPOINTS.IOS_VERIFY_RECEIPT, {
      receiptDataBase64,
    });

    // Store verification result
    if (data.isValid) {
      await storage.setJSON('subscription_verification', {
        verified: true,
        timestamp: Date.now(),
        receipt: receiptDataBase64,
      });
    }

    return data;
  } catch (error) {
    console.error('[IAP] Error verifying receipt:', error);
    throw error;
  }
};

/**
 * Finalize signup with purchase
 * @param {Object} params - Purchase details
 * @param {string} params.userId - User MongoDB ID
 * @param {string} params.productId - Product ID (e.g., 'com.crashoutbets.premium.monthly')
 * @param {string} params.expiresDate - Expiration date
 * @returns {Promise<Object>} Finalized signup result
 */
export const finalizeSignup = async ({ 
  userId, 
  productId, 
  expiresDate 
} = {}) => {
  try {
    if (!userId) {
      throw new Error('User ID is required');
    }
    if (!productId) {
      throw new Error('Product ID is required');
    }

    // Make API call
    const { data } = await api.post(API_CONFIG.ENDPOINTS.IOS_FINALIZE_SIGNUP, {
      userId,
      productId,
      expiresDate,
    });

    // Store subscription status
    await storage.setJSON('subscription_status', {
      active: true,
      productId,
      expiresDate,
      userId,
      timestamp: Date.now(),
    });

    return data;
  } catch (error) {
    console.error('[IAP] Error finalizing signup:', error);
    throw error;
  }
};

/**
 * Check subscription status
 * @returns {Promise<Object>} Subscription status
 */
export const getSubscriptionStatus = async () => {
  try {
    const status = await storage.getJSON('subscription_status');
    
    if (!status) {
      return {
        active: false,
        expired: true,
        productId: null,
        expiresDate: null,
      };
    }

    // Check if subscription is expired
    if (status.expiresDate) {
      const expiryDate = new Date(status.expiresDate);
      const now = new Date();
      
      if (expiryDate < now) {
        // Subscription expired
        await storage.removeItem('subscription_status');
        return {
          active: false,
          expired: true,
          productId: status.productId,
          expiresDate: status.expiresDate,
        };
      }
    }

    return {
      active: status.active,
      expired: false,
      productId: status.productId,
      expiresDate: status.expiresDate,
    };
  } catch (error) {
    console.error('[IAP] Error checking subscription status:', error);
    return {
      active: false,
      expired: true,
      productId: null,
      expiresDate: null,
    };
  }
};

/**
 * Clear subscription data
 */
export const clearSubscriptionData = async () => {
  try {
    await storage.removeItem('subscription_status');
    await storage.removeItem('subscription_verification');
    console.log('[IAP] Subscription data cleared');
  } catch (error) {
    console.error('[IAP] Error clearing subscription data:', error);
  }
};

/**
 * Get available products
 * @returns {Array} Available subscription products
 */
export const getAvailableProducts = () => {
  return [
    {
      id: 'com.crashoutbets.premium.monthly',
      type: 'monthly',
      price: '$9.99',
      priceValue: 9.99,
      currency: 'USD',
      title: 'Monthly Premium',
      description: 'Full access to all premium features',
      duration: '1 month',
    },
    {
      id: 'com.crashoutbets.premium.yearly',
      type: 'yearly',
      price: '$99.99',
      priceValue: 99.99,
      currency: 'USD',
      title: 'Yearly Premium',
      description: 'Save 20% with annual billing',
      duration: '1 year',
      savings: '20%',
    },
  ];
};

/**
 * Restore purchases
 * @param {string} userId - User ID
 * @returns {Promise<Object>} Restored purchase data
 */
export const restorePurchases = async (userId) => {
  try {
    // In a real implementation, this would check with Apple's servers
    // For now, check local storage
    const status = await getSubscriptionStatus();
    
    if (status.active) {
      return {
        success: true,
        subscription: status,
        message: 'Subscription restored successfully',
      };
    }

    return {
      success: false,
      subscription: null,
      message: 'No active subscription found',
    };
  } catch (error) {
    console.error('[IAP] Error restoring purchases:', error);
    throw error;
  }
};

export default {
  verifyIOSReceipt,
  finalizeSignup,
  getSubscriptionStatus,
  clearSubscriptionData,
  getAvailableProducts,
  restorePurchases,
}; 