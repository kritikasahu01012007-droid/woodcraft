import React, { useState, useEffect } from 'react';
import { X, Truck, MessageCircle, Calculator, Loader2, MapPin } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { Product } from '../types';
import { calculateShipping } from '../data';

interface OrderModalProps {
  isOpen: boolean;
  onClose: () => void;
  product: Product | null;
}

export const OrderModal: React.FC<OrderModalProps> = ({ isOpen, onClose, product }) => {
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    pincode: '',
    address: '',
    quantity: 1
  });
  
  const [shippingState, setShippingState] = useState<{
    calculated: boolean;
    loading: boolean;
    cost: number;
    distance: number;
    isCustomQuote: boolean;
    isFree: boolean;
    error?: string;
  }>({
    calculated: false,
    loading: false,
    cost: 0,
    distance: 0,
    isCustomQuote: false,
    isFree: false
  });

  // Reset state when product changes or modal opens
  useEffect(() => {
    if (isOpen) {
      setShippingState({ 
        calculated: false, 
        loading: false, 
        cost: 0, 
        distance: 0, 
        isCustomQuote: false, 
        isFree: false 
      });
      setFormData(prev => ({ ...prev, quantity: 1 }));
    }
  }, [isOpen, product]);

  if (!isOpen || !product) return null;

  const handleCalculateShipping = async () => {
    if (formData.pincode.length !== 6) {
      setShippingState(prev => ({ ...prev, error: "Please enter a valid 6-digit pincode" }));
      return;
    }

    setShippingState(prev => ({ ...prev, loading: true, error: undefined }));

    // Simulate API call delay
    setTimeout(() => {
      const orderValue = product.price * formData.quantity;
      const result = calculateShipping(formData.pincode, orderValue);

      setShippingState({
        calculated: true,
        loading: false,
        cost: result.cost,
        distance: result.distance,
        isCustomQuote: result.isCustomQuote,
        isFree: result.isFree
      });
    }, 1200);
  };

  const handleConfirmOrder = () => {
    const orderValue = product.price * formData.quantity;
    const total = orderValue + shippingState.cost;
    
    // --- WhatsApp Message Format ---
    const message = `Hi, I want to order furniture:

📦 *Product:* ${product.name}
💰 *Product Price:* ₹${product.price.toLocaleString()} x ${formData.quantity}
📍 *Delivery Location:* ${formData.pincode}
truck *Distance:* ${shippingState.distance} km from Bhilai
🚚 *Shipping Charge:* ${shippingState.isFree ? 'FREE' : shippingState.isCustomQuote ? 'Contact for Quote' : '₹' + shippingState.cost} ${!shippingState.isFree && !shippingState.isCustomQuote ? '(@ ₹10/km)' : ''}
💵 *Total Amount:* ${shippingState.isCustomQuote ? 'To be calculated' : '₹' + total.toLocaleString()}

👤 *Name:* ${formData.name}
📱 *Phone:* ${formData.phone}
🏠 *Address:* ${formData.address || 'Not provided'}

Please confirm my order!`;

    const phoneNumber = "919399856553";
    window.open(`https://wa.me/${phoneNumber}?text=${encodeURIComponent(message)}`, '_blank');
    onClose();
  };

  return (
    <div className="fixed inset-0 z-[60] flex items-center justify-center px-4">
      <div className="absolute inset-0 bg-black/60 backdrop-blur-sm" onClick={onClose} />
      <AnimatePresence>
        {isOpen && (
          <motion.div 
            initial={{ opacity: 0, scale: 0.95, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 20 }}
            className="bg-white text-gray-900 rounded-3xl w-full max-w-lg overflow-hidden relative z-10 shadow-2xl flex flex-col max-h-[90vh]"
          >
            {/* Header */}
            <div className="p-6 border-b border-gray-100 flex justify-between items-center bg-gray-50">
              <div>
                <h3 className="text-xl font-bold text-gray-900">Order Details</h3>
                <p className="text-sm text-gray-500">Shipping from Bhilai, Chhattisgarh</p>
              </div>
              <button onClick={onClose} className="p-2 hover:bg-gray-200 rounded-full transition-colors text-gray-600">
                <X size={20} />
              </button>
            </div>

            {/* Scrollable Content */}
            <div className="p-6 overflow-y-auto custom-scrollbar">
              {/* Product Summary */}
              <div className="flex gap-4 mb-6 bg-gray-50 p-4 rounded-2xl border border-gray-100">
                <div className="w-20 h-20 rounded-xl overflow-hidden flex-shrink-0 bg-white border border-gray-200">
                  <img src={product.image} alt={product.name} className="w-full h-full object-cover" />
                </div>
                <div>
                  <h4 className="font-bold text-gray-900 line-clamp-1">{product.name}</h4>
                  <p className="text-sm text-gray-500 mb-1">{product.category}</p>
                  <p className="text-wood-accent font-bold">₹{product.price.toLocaleString()}</p>
                </div>
              </div>

              {/* Form */}
              <div className="space-y-5">
                {/* Personal Info */}
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-bold uppercase text-gray-500 mb-1.5">Full Name</label>
                    <input 
                      type="text" 
                      className="w-full bg-gray-50 border border-gray-200 rounded-xl px-3 py-2.5 focus:ring-2 focus:ring-black/5 focus:border-gray-300 focus:outline-none transition-all text-gray-900 placeholder-gray-400"
                      value={formData.name}
                      onChange={e => setFormData({...formData, name: e.target.value})}
                      placeholder="Rahul Kumar"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-bold uppercase text-gray-500 mb-1.5">Phone Number</label>
                    <input 
                      type="tel" 
                      className="w-full bg-gray-50 border border-gray-200 rounded-xl px-3 py-2.5 focus:ring-2 focus:ring-black/5 focus:border-gray-300 focus:outline-none transition-all text-gray-900 placeholder-gray-400"
                      value={formData.phone}
                      onChange={e => setFormData({...formData, phone: e.target.value})}
                      placeholder="9876543210"
                    />
                  </div>
                </div>

                {/* Shipping Info */}
                <div>
                   <label className="block text-xs font-bold uppercase text-gray-500 mb-1.5">Delivery Address (Optional)</label>
                   <div className="relative">
                     <MapPin className="absolute left-3 top-3 text-gray-400" size={16} />
                     <input 
                       type="text"
                       className="w-full bg-gray-50 border border-gray-200 rounded-xl pl-10 pr-3 py-2.5 focus:ring-2 focus:ring-black/5 focus:border-gray-300 focus:outline-none transition-all text-gray-900 placeholder-gray-400"
                       value={formData.address}
                       onChange={e => setFormData({...formData, address: e.target.value})}
                       placeholder="Sector 1, Street 4, Bhilai..."
                     />
                   </div>
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-bold uppercase text-gray-500 mb-1.5">Pincode</label>
                    <input 
                      type="text" 
                      maxLength={6}
                      className="w-full bg-gray-50 border border-gray-200 rounded-xl px-3 py-2.5 focus:ring-2 focus:ring-black/5 focus:border-gray-300 focus:outline-none transition-all text-gray-900 placeholder-gray-400"
                      value={formData.pincode}
                      onChange={e => {
                        setShippingState(prev => ({...prev, calculated: false}));
                        setFormData({...formData, pincode: e.target.value.replace(/\D/g,'')});
                      }}
                      placeholder="490001"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-bold uppercase text-gray-500 mb-1.5">Quantity</label>
                    <div className="flex items-center gap-2">
                      <button 
                        onClick={() => setFormData(prev => ({...prev, quantity: Math.max(1, prev.quantity - 1)}))}
                        className="w-10 h-10 rounded-xl bg-gray-100 hover:bg-gray-200 flex items-center justify-center font-bold text-gray-600 transition-colors"
                      >-</button>
                      <span className="flex-1 text-center font-bold text-lg text-gray-900">{formData.quantity}</span>
                      <button 
                        onClick={() => setFormData(prev => ({...prev, quantity: prev.quantity + 1}))}
                        className="w-10 h-10 rounded-xl bg-gray-100 hover:bg-gray-200 flex items-center justify-center font-bold text-gray-600 transition-colors"
                      >+</button>
                    </div>
                  </div>
                </div>

                {/* Error Message */}
                {shippingState.error && (
                  <motion.p 
                    initial={{ opacity: 0, y: -10 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="text-red-500 text-sm bg-red-50 p-3 rounded-xl border border-red-100 text-center"
                  >
                    {shippingState.error}
                  </motion.p>
                )}

                {/* Calculate Button */}
                {!shippingState.calculated && (
                  <button 
                    onClick={handleCalculateShipping}
                    disabled={shippingState.loading || formData.pincode.length !== 6}
                    className="w-full py-3.5 rounded-xl bg-gray-900 text-white font-medium hover:bg-gray-800 disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2 mt-2 transition-all shadow-md hover:shadow-lg"
                  >
                    {shippingState.loading ? <Loader2 className="animate-spin" size={18} /> : <Calculator size={18} />}
                    {shippingState.loading ? 'Calculating Charges...' : 'Calculate Shipping'}
                  </button>
                )}

                {/* Shipping Result & Total */}
                <AnimatePresence>
                  {shippingState.calculated && (
                    <motion.div 
                      initial={{ opacity: 0, height: 0 }}
                      animate={{ opacity: 1, height: 'auto' }}
                      exit={{ opacity: 0, height: 0 }}
                      className="bg-green-50/50 border border-green-100 rounded-xl p-5 space-y-3 overflow-hidden"
                    >
                      <div className="flex justify-between text-sm">
                        <span className="text-gray-600">Distance from Bhilai</span>
                        <span className="font-medium text-gray-900">{shippingState.distance} km</span>
                      </div>
                      <div className="flex justify-between text-sm">
                        <span className="text-gray-600">Subtotal ({formData.quantity}x)</span>
                        <span className="font-medium text-gray-900">₹{(product.price * formData.quantity).toLocaleString()}</span>
                      </div>
                      <div className="flex justify-between text-sm">
                        <span className="text-gray-600 flex items-center gap-1.5">
                          <Truck size={14} /> 
                          Shipping {shippingState.isFree ? '(Orders > 50k)' : shippingState.isCustomQuote ? '' : '(@ ₹10/km)'}
                        </span>
                        <span className={`font-medium ${shippingState.isFree ? 'text-green-700' : 'text-gray-900'}`}>
                          {shippingState.isFree 
                            ? 'Free Delivery' 
                            : shippingState.isCustomQuote 
                              ? 'Contact for Quote' 
                              : `₹${shippingState.cost.toLocaleString()}`
                          }
                        </span>
                      </div>
                      <div className="border-t border-green-200/60 pt-3 mt-1 flex justify-between items-end">
                        <span className="font-bold text-gray-900">Total Amount</span>
                        <span className="font-bold text-2xl text-gray-900">
                          {shippingState.isCustomQuote 
                             ? '₹' + (product.price * formData.quantity).toLocaleString() + '+'
                             : '₹' + ((product.price * formData.quantity) + shippingState.cost).toLocaleString()
                          }
                        </span>
                      </div>
                      {shippingState.isCustomQuote && (
                        <p className="text-[10px] text-orange-600 mt-1">
                          *Distance is over 200km. Please contact us for a custom shipping quote.
                        </p>
                      )}
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            </div>

            {/* Footer Actions */}
            <div className="p-6 border-t border-gray-100 bg-gray-50/50">
              <button 
                onClick={handleConfirmOrder}
                disabled={!shippingState.calculated || !formData.name || !formData.phone}
                className="w-full py-4 rounded-xl bg-[#25D366] text-white font-bold hover:bg-[#20bd5a] disabled:opacity-50 disabled:cursor-not-allowed disabled:bg-gray-300 transition-all shadow-lg hover:shadow-xl flex items-center justify-center gap-2.5"
              >
                <MessageCircle size={22} className="fill-current" />
                Place Order on WhatsApp
              </button>
              <p className="text-[10px] text-center text-gray-400 mt-3">
                Clicking this will open WhatsApp with your pre-filled order details.
              </p>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};