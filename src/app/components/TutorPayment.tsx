import { Sidebar } from './Sidebar';
import { TopBar } from './TopBar';
import { Screen } from '../App';
import { 
  ArrowLeft,
  CreditCard,
  Lock,
  CheckCircle,
  Calendar,
  Clock,
  DollarSign,
  Shield,
  Sparkles,
  AlertCircle,
  Video,
  User,
  Star
} from 'lucide-react';
import { useState } from 'react';

interface TutorPaymentProps {
  navigateTo: (screen: Screen) => void;
}

export function TutorPayment({ navigateTo }: TutorPaymentProps) {
  const [paymentMethod, setPaymentMethod] = useState<'card' | 'paypal' | 'wallet'>('card');
  const [cardNumber, setCardNumber] = useState('');
  const [cardName, setCardName] = useState('');
  const [expiryDate, setExpiryDate] = useState('');
  const [cvv, setCvv] = useState('');
  const [saveCard, setSaveCard] = useState(false);
  const [promoCode, setPromoCode] = useState('');
  const [discount, setDiscount] = useState(0);

  // Mock booking data
  const booking = {
    tutor: {
      name: 'Sarah Johnson',
      title: 'Senior Software Engineer at Google',
      image: '👩‍💻',
      rating: 4.9
    },
    date: 'Today - Dec 16, 2024',
    time: '02:00 PM',
    duration: '1 hour',
    price: 1200,
    serviceFee: 120,
    tax: 66
  };

  const subtotal = booking.price;
  const total = subtotal + booking.serviceFee + booking.tax - discount;

  const handleApplyPromo = () => {
    if (promoCode.toLowerCase() === 'first20') {
      setDiscount(240);
      alert('Promo code applied! ₹240 discount');
    } else if (promoCode) {
      alert('Invalid promo code');
    }
  };

  const handlePayment = () => {
    if (paymentMethod === 'card') {
      if (!cardNumber || !cardName || !expiryDate || !cvv) {
        alert('Please fill in all card details');
        return;
      }
    }
    
    // Simulate payment processing
    alert('Processing payment...');
    setTimeout(() => {
      navigateTo('payment-success');
    }, 1500);
  };

  return (
    <div className="flex min-h-screen bg-gradient-to-br from-[#f6f6f6] to-[#ffffff]">
      <Sidebar currentScreen="interview-tutor" navigateTo={navigateTo} />
      
      <main className="flex-1 overflow-x-hidden">
        <TopBar navigateTo={navigateTo} />
        
        <div className="pt-20 px-4 sm:px-6 lg:px-8 pb-8">
          {/* Header */}
          <div className="mb-6">
            <button
              onClick={() => navigateTo('tutor-details')}
              className="flex items-center gap-2 text-[#6f6f6f] hover:text-[#023047] transition-colors mb-4"
            >
              <ArrowLeft className="w-5 h-5" />
              <span>Back to Tutor Details</span>
            </button>
            
            <div className="flex items-center gap-3">
              <h1 className="text-[#000000] text-2xl sm:text-3xl">Complete Payment</h1>
              <div className="w-10 h-10 bg-gradient-to-r from-[#FFC300] to-[#ffdd57] rounded-xl flex items-center justify-center shadow-lg">
                <CreditCard className="w-6 h-6 text-[#023047] animate-pulse" />
              </div>
            </div>
            <p className="text-[#6f6f6f] mt-2">Secure payment powered by industry-leading encryption</p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            {/* Payment Form */}
            <div className="lg:col-span-2 space-y-6">
              {/* Security Badge */}
              <div className="bg-gradient-to-r from-[#059669]/10 to-[#047857]/10 rounded-2xl p-4 border border-[#059669]/30">
                <div className="flex items-center gap-3">
                  <Shield className="w-6 h-6 text-[#059669]" />
                  <div>
                    <h3 className="text-[#000000] font-medium">Secure Payment</h3>
                    <p className="text-sm text-[#6f6f6f]">Your payment information is encrypted and secure</p>
                  </div>
                </div>
              </div>

              {/* Payment Method Selection */}
              <div className="bg-white rounded-2xl shadow-xl border border-[#d3d3d3]/30 p-6 sm:p-8">
                <h2 className="text-[#000000] text-xl mb-6 flex items-center gap-2">
                  <CreditCard className="w-5 h-5 text-[#FFC300]" />
                  Payment Method
                </h2>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
                  <button
                    onClick={() => setPaymentMethod('card')}
                    className={`p-4 rounded-xl border-2 transition-all ${
                      paymentMethod === 'card'
                        ? 'border-[#FFC300] bg-gradient-to-r from-[#FFC300]/10 to-[#ffdd57]/10 shadow-lg'
                        : 'border-[#d3d3d3] hover:border-[#FFC300]/50'
                    }`}
                  >
                    <CreditCard className={`w-6 h-6 mb-2 mx-auto ${paymentMethod === 'card' ? 'text-[#FFC300]' : 'text-[#6f6f6f]'}`} />
                    <div className="text-sm font-medium text-[#000000]">Credit/Debit</div>
                  </button>

                  <button
                    onClick={() => setPaymentMethod('paypal')}
                    className={`p-4 rounded-xl border-2 transition-all ${
                      paymentMethod === 'paypal'
                        ? 'border-[#FFC300] bg-gradient-to-r from-[#FFC300]/10 to-[#ffdd57]/10 shadow-lg'
                        : 'border-[#d3d3d3] hover:border-[#FFC300]/50'
                    }`}
                  >
                    <div className={`w-6 h-6 mb-2 mx-auto flex items-center justify-center text-lg ${paymentMethod === 'paypal' ? 'text-[#FFC300]' : 'text-[#6f6f6f]'}`}>
                      PP
                    </div>
                    <div className="text-sm font-medium text-[#000000]">PayPal</div>
                  </button>

                  <button
                    onClick={() => setPaymentMethod('wallet')}
                    className={`p-4 rounded-xl border-2 transition-all ${
                      paymentMethod === 'wallet'
                        ? 'border-[#FFC300] bg-gradient-to-r from-[#FFC300]/10 to-[#ffdd57]/10 shadow-lg'
                        : 'border-[#d3d3d3] hover:border-[#FFC300]/50'
                    }`}
                  >
                    <DollarSign className={`w-6 h-6 mb-2 mx-auto ${paymentMethod === 'wallet' ? 'text-[#FFC300]' : 'text-[#6f6f6f]'}`} />
                    <div className="text-sm font-medium text-[#000000]">Wallet</div>
                  </button>
                </div>

                {/* Card Payment Form */}
                {paymentMethod === 'card' && (
                  <div className="space-y-4">
                    <div>
                      <label className="block text-[#000000] mb-2 font-medium">Card Number</label>
                      <div className="relative">
                        <input
                          type="text"
                          value={cardNumber}
                          onChange={(e) => setCardNumber(e.target.value)}
                          placeholder="1234 5678 9012 3456"
                          className="w-full px-4 py-3 bg-[#f6f6f6] border-2 border-transparent rounded-xl focus:outline-none focus:border-[#FFC300] focus:ring-2 focus:ring-[#FFC300]/20 text-[#000000] transition-all"
                        />
                        <CreditCard className="absolute right-4 top-1/2 transform -translate-y-1/2 w-5 h-5 text-[#6f6f6f]" />
                      </div>
                    </div>

                    <div>
                      <label className="block text-[#000000] mb-2 font-medium">Cardholder Name</label>
                      <input
                        type="text"
                        value={cardName}
                        onChange={(e) => setCardName(e.target.value)}
                        placeholder="John Doe"
                        className="w-full px-4 py-3 bg-[#f6f6f6] border-2 border-transparent rounded-xl focus:outline-none focus:border-[#FFC300] focus:ring-2 focus:ring-[#FFC300]/20 text-[#000000] transition-all"
                      />
                    </div>

                    <div className="grid grid-cols-2 gap-4">
                      <div>
                        <label className="block text-[#000000] mb-2 font-medium">Expiry Date</label>
                        <input
                          type="text"
                          value={expiryDate}
                          onChange={(e) => setExpiryDate(e.target.value)}
                          placeholder="MM/YY"
                          className="w-full px-4 py-3 bg-[#f6f6f6] border-2 border-transparent rounded-xl focus:outline-none focus:border-[#FFC300] focus:ring-2 focus:ring-[#FFC300]/20 text-[#000000] transition-all"
                        />
                      </div>

                      <div>
                        <label className="block text-[#000000] mb-2 font-medium">CVV</label>
                        <div className="relative">
                          <input
                            type="text"
                            value={cvv}
                            onChange={(e) => setCvv(e.target.value)}
                            placeholder="123"
                            maxLength={4}
                            className="w-full px-4 py-3 bg-[#f6f6f6] border-2 border-transparent rounded-xl focus:outline-none focus:border-[#FFC300] focus:ring-2 focus:ring-[#FFC300]/20 text-[#000000] transition-all"
                          />
                          <Lock className="absolute right-4 top-1/2 transform -translate-y-1/2 w-5 h-5 text-[#6f6f6f]" />
                        </div>
                      </div>
                    </div>

                    <label className="flex items-center gap-2 cursor-pointer">
                      <input
                        type="checkbox"
                        checked={saveCard}
                        onChange={(e) => setSaveCard(e.target.checked)}
                        className="w-4 h-4 rounded border-[#d3d3d3] text-[#FFC300] focus:ring-[#FFC300] cursor-pointer"
                      />
                      <span className="text-sm text-[#6f6f6f]">Save card for future payments</span>
                    </label>
                  </div>
                )}

                {/* PayPal */}
                {paymentMethod === 'paypal' && (
                  <div className="text-center py-8">
                    <div className="w-20 h-20 bg-gradient-to-r from-[#FFC300] to-[#ffdd57] rounded-2xl flex items-center justify-center mx-auto mb-4">
                      <span className="text-3xl">PP</span>
                    </div>
                    <h3 className="text-[#000000] mb-2">Continue with PayPal</h3>
                    <p className="text-[#6f6f6f] text-sm mb-6">You'll be redirected to PayPal to complete your payment</p>
                    <button className="px-8 py-3 bg-[#0070ba] text-white rounded-xl hover:bg-[#005ea6] transition-all font-medium">
                      Login to PayPal
                    </button>
                  </div>
                )}

                {/* Wallet */}
                {paymentMethod === 'wallet' && (
                  <div className="text-center py-8">
                    <div className="w-20 h-20 bg-gradient-to-r from-[#FFC300] to-[#ffdd57] rounded-2xl flex items-center justify-center mx-auto mb-4">
                      <DollarSign className="w-10 h-10 text-[#023047]" />
                    </div>
                    <h3 className="text-[#000000] mb-2">Wallet Balance</h3>
                    <div className="text-3xl font-bold text-[#023047] mb-2">$500.00</div>
                    <p className="text-[#6f6f6f] text-sm">You have sufficient balance to complete this payment</p>
                  </div>
                )}
              </div>

              {/* Promo Code */}
              <div className="bg-white rounded-2xl shadow-xl border border-[#d3d3d3]/30 p-6">
                <h3 className="text-[#000000] font-medium mb-4 flex items-center gap-2">
                  <Sparkles className="w-5 h-5 text-[#FFC300]" />
                  Have a Promo Code?
                </h3>
                <div className="flex gap-3">
                  <input
                    type="text"
                    value={promoCode}
                    onChange={(e) => setPromoCode(e.target.value)}
                    placeholder="Enter promo code"
                    className="flex-1 px-4 py-3 bg-[#f6f6f6] border-2 border-transparent rounded-xl focus:outline-none focus:border-[#FFC300] focus:ring-2 focus:ring-[#FFC300]/20 text-[#000000] transition-all"
                  />
                  <button
                    onClick={handleApplyPromo}
                    className="px-6 py-3 bg-gradient-to-r from-[#023047] to-[#034563] text-white rounded-xl hover:shadow-lg transition-all font-medium"
                  >
                    Apply
                  </button>
                </div>
                {discount > 0 && (
                  <div className="mt-3 flex items-center gap-2 text-[#059669]">
                    <CheckCircle className="w-5 h-5" />
                    <span className="text-sm font-medium">Promo code applied! ₹{discount} discount</span>
                  </div>
                )}
              </div>

              {/* Cancellation Policy */}
              <div className="bg-gradient-to-r from-[#FFC300]/10 to-[#ffdd57]/10 rounded-2xl p-6 border border-[#FFC300]/30">
                <div className="flex items-start gap-3">
                  <AlertCircle className="w-6 h-6 text-[#FFC300] flex-shrink-0" />
                  <div>
                    <h3 className="text-[#000000] font-medium mb-2">Cancellation Policy</h3>
                    <ul className="text-sm text-[#6f6f6f] space-y-1">
                      <li>• Free cancellation up to 24 hours before the session</li>
                      <li>• 50% refund if cancelled 12-24 hours before</li>
                      <li>• No refund if cancelled less than 12 hours before</li>
                      <li>• You can reschedule up to 2 times for free</li>
                    </ul>
                  </div>
                </div>
              </div>
            </div>

            {/* Order Summary */}
            <div className="lg:col-span-1">
              <div className="bg-white rounded-2xl shadow-xl border border-[#d3d3d3]/30 p-6 sticky top-24">
                <h2 className="text-[#000000] text-xl mb-6">Order Summary</h2>

                {/* Tutor Info */}
                <div className="mb-6 p-4 bg-gradient-to-r from-[#f6f6f6] to-white rounded-xl">
                  <div className="flex items-center gap-3 mb-3">
                    <div className="text-4xl">{booking.tutor.image}</div>
                    <div>
                      <h3 className="text-[#000000] font-medium">{booking.tutor.name}</h3>
                      <p className="text-sm text-[#6f6f6f]">{booking.tutor.title}</p>
                    </div>
                  </div>
                  <div className="flex items-center gap-1 text-sm">
                    <Star className="w-4 h-4 text-[#FFC300] fill-current" />
                    <span className="text-[#000000] font-medium">{booking.tutor.rating}</span>
                  </div>
                </div>

                {/* Session Details */}
                <div className="space-y-3 mb-6 pb-6 border-b border-[#d3d3d3]/30">
                  <div className="flex items-center gap-3 text-sm">
                    <Calendar className="w-5 h-5 text-[#FFC300]" />
                    <div>
                      <div className="text-[#6f6f6f]">Date</div>
                      <div className="text-[#000000] font-medium">{booking.date}</div>
                    </div>
                  </div>
                  <div className="flex items-center gap-3 text-sm">
                    <Clock className="w-5 h-5 text-[#FFC300]" />
                    <div>
                      <div className="text-[#6f6f6f]">Time</div>
                      <div className="text-[#000000] font-medium">{booking.time}</div>
                    </div>
                  </div>
                  <div className="flex items-center gap-3 text-sm">
                    <Video className="w-5 h-5 text-[#FFC300]" />
                    <div>
                      <div className="text-[#6f6f6f]">Duration</div>
                      <div className="text-[#000000] font-medium">{booking.duration}</div>
                    </div>
                  </div>
                </div>

                {/* Price Breakdown */}
                <div className="space-y-3 mb-6 pb-6 border-b border-[#d3d3d3]/30">
                  <div className="flex justify-between text-sm">
                    <span className="text-[#6f6f6f]">Session Price</span>
                    <span className="text-[#000000] font-medium">₹{booking.price.toFixed(2)}</span>
                  </div>
                  <div className="flex justify-between text-sm">
                    <span className="text-[#6f6f6f]">Service Fee</span>
                    <span className="text-[#000000] font-medium">₹{booking.serviceFee.toFixed(2)}</span>
                  </div>
                  <div className="flex justify-between text-sm">
                    <span className="text-[#6f6f6f]">Tax</span>
                    <span className="text-[#000000] font-medium">₹{booking.tax.toFixed(2)}</span>
                  </div>
                  {discount > 0 && (
                    <div className="flex justify-between text-sm">
                      <span className="text-[#059669]">Discount</span>
                      <span className="text-[#059669] font-medium">-₹{discount.toFixed(2)}</span>
                    </div>
                  )}
                </div>

                {/* Total */}
                <div className="flex justify-between items-center mb-6">
                  <span className="text-[#000000] font-medium text-lg">Total</span>
                  <span className="text-[#023047] font-bold text-2xl">₹{total.toFixed(2)}</span>
                </div>

                {/* Pay Button */}
                <button
                  onClick={handlePayment}
                  className="w-full py-4 bg-gradient-to-r from-[#FFC300] to-[#ffdd57] text-[#000000] rounded-xl hover:shadow-lg hover:shadow-[#FFC300]/30 transition-all font-medium flex items-center justify-center gap-2 transform hover:scale-105"
                >
                  <Lock className="w-5 h-5" />
                  <span>Complete Payment</span>
                </button>

                <p className="text-xs text-[#6f6f6f] text-center mt-4">
                  By completing this payment, you agree to our Terms of Service and Privacy Policy
                </p>
              </div>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}