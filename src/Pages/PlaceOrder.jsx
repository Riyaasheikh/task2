import React, { useContext, useEffect, useMemo, useRef, useState } from "react";
import Title from "../Components/Title";
import { ShopContext } from "../Context/ShopContext";

/**
 * PlaceOrder.jsx
 * Rewritten with improved UX:
 * - Real-time validation
 * - Inline errors + icons
 * - Error summary + scroll-to-first-error & focus
 * - Accessible attributes (aria-invalid, aria-describedby)
 * - City autocomplete preserved
 */

const pakistaniCities = [
  'Abbottabad', 'Attock', 'Badin', 'Bagh', 'Bahawalpur', 'Bhakkar', 'Bhalwal',
  'Bhimber', 'Buner', 'Chakwal', 'Chiniot', 'Chishtian', 'Dadu', 'Daska', 'Dera Ghazi Khan',
  'Dera Ismail Khan', 'Faisalabad', 'Ghotki', 'Gujar Khan', 'Gujranwala', 'Gujrat',
  'Hafizabad', 'Haripur', 'Hyderabad', 'Islamabad', 'Jacobabad', 'Jaranwala', 'Jhelum',
  'Kamber', 'Karachi', 'Kasur', 'Khairpur', 'Khanewal', 'Kharian', 'Khushab', 'Kohat',
  'Kotli', 'Lahore', 'Larkana', 'Mandi Bahauddin', 'Mardan', 'Mianwali', 'Mirpur',
  'Multan', 'Muridke', 'Muzaffarabad', 'Muzaffargarh', 'Narowal', 'Nawabshah', 'Nowshera',
  'Okara', 'Pakpattan', 'Peshawar', 'Quetta', 'Rahim Yar Khan', 'Rawalpindi', 'Sadiqabad',
  'Sahiwal', 'Sargodha', 'Sheikhupura', 'Sialkot', 'Skardu', 'Swat', 'Swabi',
  'Tando Adam', 'Taxila', 'Toba Tek Singh', 'Vehari', 'Wah Cantonment', 'Wazirabad'
];

const initialState = {
  firstName: '',
  lastName: '',
  email: '',
  street: '',
  city: '',
  state: '',
  zipCode: '',
  country: 'Pakistan',
  phone: ''
};

const PlaceOrder = () => {
  const { navigate } = useContext(ShopContext);

  const [formData, setFormData] = useState(initialState);
  const [errors, setErrors] = useState({});
  const [isSubmitted, setIsSubmitted] = useState(false);

  // City autocomplete state
  const [citySearch, setCitySearch] = useState('');
  const [showCityDropdown, setShowCityDropdown] = useState(false);

  // refs for focusing / scrolling to first invalid input
  const refs = useRef({
    firstName: React.createRef(),
    lastName: React.createRef(),
    email: React.createRef(),
    street: React.createRef(),
    city: React.createRef(),
    state: React.createRef(),
    zipCode: React.createRef(),
    phone: React.createRef()
  });

  // Accessible live region for summary errors
  const errorSummaryRef = useRef(null);

  useEffect(() => {
    // Sync citySearch with formData.city when changed programmatically
    setCitySearch(formData.city || '');
  }, [formData.city]);

  // VALIDATION HELPERS
  const validateField = (name, value) => {
    // trim for validation
    const v = typeof value === 'string' ? value.trim() : value;

    switch (name) {
      case 'firstName':
      case 'lastName':
        if (!v) return `${name === 'firstName' ? 'First' : 'Last'} name is required`;
        return '';
      case 'email':
        if (!v) return 'Email is required';
        if (!/\S+@\S+\.\S+/.test(v)) return 'Enter a valid email address';
        return '';
      case 'street':
        if (!v) return 'Street address is required';
        return '';
      case 'city':
        if (!v) return 'City is required';
        return '';
      case 'state':
        if (!v) return 'State is required';
        return '';
      case 'zipCode':
        if (!v) return 'Zip code is required';
        if (!/^\d{5}$/.test(v)) return 'Zip code must be 5 digits';
        return '';
      case 'phone': {
        if (!v) return 'Phone number is required';
        const digits = v.replace(/\D/g, '');
        // Accept: 11 digits starting with 03 (local) OR 12 digits starting with 92 (country code) OR 11 digits without leading zero
        if (/^03\d{9}$/.test(digits)) return ''; // starts with 03 and 11 digits
        if (/^92\d{10}$/.test(digits)) return ''; // 92XXXXXXXXXX (country code, 12 digits)
        if (/^\d{10}$/.test(digits)) return ''; // 10 digit fallback
        return 'Phone must be a valid Pakistan number (e.g. 03XXXXXXXXX or +92XXXXXXXXX)';
      }
      case 'country':
        if (!v) return 'Country is required';
        return '';
      default:
        return '';
    }
  };

  const validateAll = (data = formData) => {
    const newErrors = {};
    Object.keys(initialState).forEach((key) => {
      const err = validateField(key, data[key]);
      if (err) newErrors[key] = err;
    });
    return newErrors;
  };

  // Derived state: is form valid
  const formErrorsMemo = useMemo(() => validateAll(formData), [formData]);
  const isFormValid = Object.keys(formErrorsMemo).length === 0;

  // Handling input changes
  const handleChange = (e) => {
    const { name, value } = e.target;
    // Immediate update
    setFormData(prev => ({ ...prev, [name]: value }));

    // Clear error for that field as soon as user types
    if (errors[name]) {
      setErrors(prev => {
        const copy = { ...prev };
        delete copy[name];
        return copy;
      });
    }
  };

  // City search box (separate so dropdown works nicely)
  const handleCitySearch = (e) => {
    const value = e.target.value;
    setCitySearch(value);
    setFormData(prev => ({ ...prev, city: value }));

    if (value.length > 0) setShowCityDropdown(true);
    else setShowCityDropdown(false);

    if (errors.city) {
      setErrors(prev => {
        const copy = { ...prev };
        delete copy.city;
        return copy;
      });
    }
  };

  const selectCity = (city) => {
    setFormData(prev => ({ ...prev, city }));
    setCitySearch(city);
    setShowCityDropdown(false);
    if (errors.city) {
      setErrors(prev => {
        const copy = { ...prev };
        delete copy.city;
        return copy;
      });
    }
  };

  const filteredCities = pakistaniCities.filter(c => c.toLowerCase().includes(citySearch.toLowerCase()));

  // On blur, validate single field
  const handleBlur = (e) => {
    const { name, value } = e.target;
    const err = validateField(name, value);
    setErrors(prev => ({ ...prev, ...(err ? { [name]: err } : {}) }));
  };

  // Scroll to first invalid field & focus it
  const focusFirstError = (errs) => {
    const keys = Object.keys(errs);
    if (keys.length === 0) return;
    const first = keys[0];
    const fieldRef = refs.current[first];
    if (fieldRef && fieldRef.current) {
      fieldRef.current.scrollIntoView({ behavior: 'smooth', block: 'center' });
      fieldRef.current.focus({ preventScroll: true });
    } else {
      // fallback: focus error summary
      if (errorSummaryRef.current) errorSummaryRef.current.focus();
    }
  };

  // Submit handler
  const handleSubmit = (e) => {
    e.preventDefault();
    const newErrors = validateAll();
    if (Object.keys(newErrors).length > 0) {
      setErrors(newErrors);
      // announce errors to screen readers
      setTimeout(() => {
        if (errorSummaryRef.current) errorSummaryRef.current.focus();
      }, 50);
      focusFirstError(newErrors);
      setIsSubmitted(false);
      return;
    }

    // If valid -> success flow (you can replace with real submission)
    setErrors({});
    setIsSubmitted(true);

    // Small delay to let the user see the success message then navigate
    setTimeout(() => {
      navigate('/order'); // keep your original navigation target
    }, 850);
  };

  // Small helper renderers
  const ErrorIcon = () => (
    <svg className="w-4 h-4 text-red-600 inline-block ml-2" viewBox="0 0 20 20" fill="currentColor" aria-hidden="true">
      <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm-.75-4.5a.75.75 0 011.5 0v.5a.75.75 0 01-1.5 0v-.5zm0-7a.75.75 0 011.5 0v5a.75.75 0 01-1.5 0v-5z" clipRule="evenodd" />
    </svg>
  );

  const SuccessBanner = () => (
    <div className="bg-green-50 border border-green-200 text-green-800 px-4 py-3 rounded">
      <div className="font-medium">Delivery info saved</div>
      <div className="text-sm">You're being redirected to payment — or click Continue to Payment if needed.</div>
    </div>
  );

  return (
    <div className="px-4 sm:px-6 md:px-8 py-8">
      <div className="max-w-3xl mx-auto">
        <Title text1={"DELIVERY"} text2={"INFORMATION"} />

        {/* Error summary (keyboard & screen reader focusable) */}
        {Object.keys(errors).length > 0 && (
          <div
            ref={errorSummaryRef}
            tabIndex={-1}
            aria-live="assertive"
            className="mt-6 mb-4 p-4 bg-red-50 border border-red-100 text-red-800 rounded focus:outline-none"
          >
            <div className="font-semibold mb-1">Please fix the following {Object.keys(errors).length > 1 ? 'errors' : 'error'}:</div>
            <ul className="list-disc list-inside text-sm">
              {Object.entries(errors).map(([k, v]) => (
                <li key={k} className="capitalize">
                  {v}
                </li>
              ))}
            </ul>
          </div>
        )}

        <div className="mt-6 bg-white rounded-lg shadow-sm p-6">
          {isSubmitted ? (
            <div className="mb-4">
              <SuccessBanner />
            </div>
          ) : null}

          <form onSubmit={handleSubmit} noValidate>
            {/* Name row */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {/* First Name */}
              <label className="block">
                <div className="flex items-center justify-between mb-1">
                  <span className="text-sm font-medium text-gray-700">First Name *</span>
                </div>
                <div className="relative">
                  <input
                    ref={refs.current.firstName}
                    name="firstName"
                    value={formData.firstName}
                    onChange={handleChange}
                    onBlur={handleBlur}
                    aria-invalid={errors.firstName ? 'true' : 'false'}
                    aria-describedby={errors.firstName ? 'err-firstName' : undefined}
                    className={`w-full px-4 py-2.5 rounded border focus:ring-2 focus:ring-blue-200 outline-none ${
                      errors.firstName ? 'border-red-500' : 'border-gray-300'
                    } bg-white`}
                    placeholder="First name"
                  />
                  {errors.firstName && <span id="err-firstName" className="text-red-600 text-sm mt-1 block">{errors.firstName}</span>}
                </div>
              </label>

              {/* Last Name */}
              <label className="block">
                <div className="flex items-center justify-between mb-1">
                  <span className="text-sm font-medium text-gray-700">Last Name *</span>
                </div>
                <div className="relative">
                  <input
                    ref={refs.current.lastName}
                    name="lastName"
                    value={formData.lastName}
                    onChange={handleChange}
                    onBlur={handleBlur}
                    aria-invalid={errors.lastName ? 'true' : 'false'}
                    aria-describedby={errors.lastName ? 'err-lastName' : undefined}
                    className={`w-full px-4 py-2.5 rounded border focus:ring-2 focus:ring-blue-200 outline-none ${
                      errors.lastName ? 'border-red-500' : 'border-gray-300'
                    } bg-white`}
                    placeholder="Last name"
                  />
                  {errors.lastName && <span id="err-lastName" className="text-red-600 text-sm mt-1 block">{errors.lastName}</span>}
                </div>
              </label>
            </div>

            {/* Email */}
            <div className="mt-4">
              <label className="block">
                <div className="flex items-center justify-between mb-1">
                  <span className="text-sm font-medium text-gray-700">Email Address *</span>
                </div>
                <input
                  ref={refs.current.email}
                  name="email"
                  type="email"
                  value={formData.email}
                  onChange={handleChange}
                  onBlur={handleBlur}
                  aria-invalid={errors.email ? 'true' : 'false'}
                  aria-describedby={errors.email ? 'err-email' : undefined}
                  className={`w-full px-4 py-2.5 rounded border focus:ring-2 focus:ring-blue-200 outline-none ${
                    errors.email ? 'border-red-500' : 'border-gray-300'
                  } bg-white`}
                  placeholder="you@example.com"
                />
                {errors.email && <p id="err-email" className="text-red-600 text-sm mt-1">{errors.email}</p>}
              </label>
            </div>

            {/* Street */}
            <div className="mt-4">
              <label className="block">
                <div className="flex items-center justify-between mb-1">
                  <span className="text-sm font-medium text-gray-700">Street Address *</span>
                </div>
                <input
                  ref={refs.current.street}
                  name="street"
                  value={formData.street}
                  onChange={handleChange}
                  onBlur={handleBlur}
                  aria-invalid={errors.street ? 'true' : 'false'}
                  aria-describedby={errors.street ? 'err-street' : undefined}
                  className={`w-full px-4 py-2.5 rounded border focus:ring-2 focus:ring-blue-200 outline-none ${
                    errors.street ? 'border-red-500' : 'border-gray-300'
                  } bg-white`}
                  placeholder="House #, street, colony"
                />
                {errors.street && <p id="err-street" className="text-red-600 text-sm mt-1">{errors.street}</p>}
              </label>
            </div>

            {/* City & State */}
            <div className="mt-4 grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="relative">
                <label className="block">
                  <div className="flex items-center justify-between mb-1">
                    <span className="text-sm font-medium text-gray-700">City *</span>
                  </div>
                  <input
                    ref={refs.current.city}
                    name="city"
                    value={citySearch}
                    onChange={handleCitySearch}
                    onBlur={(e) => {
                      // Hide dropdown with a tick to allow click selection
                      setTimeout(() => setShowCityDropdown(false), 150);
                      handleBlur(e);
                    }}
                    onFocus={() => { if (citySearch.length > 0) setShowCityDropdown(true); }}
                    aria-invalid={errors.city ? 'true' : 'false'}
                    aria-describedby={errors.city ? 'err-city' : undefined}
                    className={`w-full px-4 py-2.5 rounded border focus:ring-2 focus:ring-blue-200 outline-none ${
                      errors.city ? 'border-red-500' : 'border-gray-300'
                    } bg-white`}
                    placeholder="Search or select city"
                  />
                </label>

                {showCityDropdown && (
                  <div className="absolute z-20 w-full mt-1 bg-white border border-gray-200 rounded-md shadow max-h-48 overflow-auto">
                    {filteredCities.length > 0 ? (
                      filteredCities.map((c, i) => (
                        <button
                          type="button"
                          key={i}
                          onClick={() => selectCity(c)}
                          className="w-full text-left px-3 py-2 hover:bg-blue-50"
                        >
                          {c}
                        </button>
                      ))
                    ) : (
                      <div className="px-3 py-2 text-sm text-gray-500">No cities found</div>
                    )}
                  </div>
                )}

                {errors.city && <p id="err-city" className="text-red-600 text-sm mt-1">{errors.city}</p>}
              </div>

              <div>
                <label className="block">
                  <div className="flex items-center justify-between mb-1">
                    <span className="text-sm font-medium text-gray-700">State *</span>
                  </div>
                  <input
                    ref={refs.current.state}
                    name="state"
                    value={formData.state}
                    onChange={handleChange}
                    onBlur={handleBlur}
                    aria-invalid={errors.state ? 'true' : 'false'}
                    aria-describedby={errors.state ? 'err-state' : undefined}
                    className={`w-full px-4 py-2.5 rounded border focus:ring-2 focus:ring-blue-200 outline-none ${
                      errors.state ? 'border-red-500' : 'border-gray-300'
                    } bg-white`}
                    placeholder="Province / State"
                  />
                  {errors.state && <p id="err-state" className="text-red-600 text-sm mt-1">{errors.state}</p>}
                </label>
              </div>
            </div>

            {/* Zip & Country */}
            <div className="mt-4 grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block">
                  <div className="flex items-center justify-between mb-1">
                    <span className="text-sm font-medium text-gray-700">Zip Code *</span>
                  </div>
                  <input
                    ref={refs.current.zipCode}
                    name="zipCode"
                    value={formData.zipCode}
                    onChange={handleChange}
                    onBlur={handleBlur}
                    aria-invalid={errors.zipCode ? 'true' : 'false'}
                    aria-describedby={errors.zipCode ? 'err-zip' : undefined}
                    className={`w-full px-4 py-2.5 rounded border focus:ring-2 focus:ring-blue-200 outline-none ${
                      errors.zipCode ? 'border-red-500' : 'border-gray-300'
                    } bg-white`}
                    placeholder="e.g. 58000"
                  />
                  {errors.zipCode && <p id="err-zip" className="text-red-600 text-sm mt-1">{errors.zipCode}</p>}
                </label>
              </div>

              <div>
                <label className="block">
                  <div className="flex items-center justify-between mb-1">
                    <span className="text-sm font-medium text-gray-700">Country *</span>
                  </div>
                  <select
                    name="country"
                    value={formData.country}
                    onChange={handleChange}
                    className={`w-full px-4 py-2.5 rounded border focus:ring-2 focus:ring-blue-200 outline-none ${
                      errors.country ? 'border-red-500' : 'border-gray-300'
                    } bg-white`}
                  >
                    <option value="Pakistan">Pakistan</option>
                  </select>
                </label>
              </div>
            </div>

            {/* Phone */}
            <div className="mt-4">
              <label className="block">
                <div className="flex items-center justify-between mb-1">
                  <span className="text-sm font-medium text-gray-700">Phone Number *</span>
                </div>
                <input
                  ref={refs.current.phone}
                  name="phone"
                  value={formData.phone}
                  onChange={handleChange}
                  onBlur={handleBlur}
                  aria-invalid={errors.phone ? 'true' : 'false'}
                  aria-describedby={errors.phone ? 'err-phone' : undefined}
                  className={`w-full px-4 py-2.5 rounded border focus:ring-2 focus:ring-blue-200 outline-none ${
                    errors.phone ? 'border-red-500' : 'border-gray-300'
                  } bg-white`}
                  placeholder="0321xxxxxxx or +92321xxxxxxx"
                />
                {errors.phone && <p id="err-phone" className="text-red-600 text-sm mt-1">{errors.phone}</p>}
              </label>
            </div>

            {/* Footer actions */}
            <div className="mt-6 flex flex-col sm:flex-row gap-3">
              <button
                type="submit"
                disabled={!isFormValid}
                className={`flex-1 py-3 rounded text-white font-medium transition ${
                  isFormValid ? 'bg-blue-600 hover:bg-blue-700' : 'bg-gray-300 cursor-not-allowed'
                }`}
              >
                Continue to Payment
              </button>

              <button
                type="button"
                onClick={() => {
                  setFormData(initialState);
                  setErrors({});
                  setCitySearch('');
                }}
                className="flex-1 py-3 rounded border border-gray-200 text-gray-700 bg-white hover:bg-gray-50"
              >
                Reset
              </button>
            </div>

            {/* Small helper text */}
            <p className="mt-3 text-xs text-gray-500">
              We will only use this information to fulfill your order. Fields marked with * are required.
            </p>
          </form>
        </div>
      </div>
    </div>
  );
};

export default PlaceOrder;
