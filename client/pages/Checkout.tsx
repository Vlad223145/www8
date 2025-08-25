import { useState, useEffect } from "react";
import { Link, useNavigate } from "react-router-dom";
import { ArrowLeft, CreditCard, Mail, MapPin, User, Check } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useCart } from "@/contexts/CartContext";

interface FormData {
  email: string;
  firstName: string;
  lastName: string;
  address: string;
  city: string;
  postalCode: string;
  country: string;
  cardNumber: string;
  expiryDate: string;
  cvv: string;
  cardHolder: string;
}

interface FormErrors {
  email?: string;
  firstName?: string;
  lastName?: string;
  address?: string;
  city?: string;
  postalCode?: string;
  country?: string;
  cardNumber?: string;
  expiryDate?: string;
  cvv?: string;
  cardHolder?: string;
}

export default function Checkout() {
  const { cartItem, removeFromCart } = useCart();
  const navigate = useNavigate();
  const [formData, setFormData] = useState<FormData>({
    email: "",
    firstName: "",
    lastName: "",
    address: "",
    city: "",
    postalCode: "",
    country: "",
    cardNumber: "",
    expiryDate: "",
    cvv: "",
    cardHolder: "",
  });

  const [errors, setErrors] = useState<FormErrors>({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isCompleted, setIsCompleted] = useState(false);

  // Redirect if no item in cart
  useEffect(() => {
    if (!cartItem) {
      navigate("/shop");
    }
  }, [cartItem, navigate]);

  if (!cartItem) {
    return null;
  }

  const validateForm = (): boolean => {
    const newErrors: FormErrors = {};

    // Email validation
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!formData.email.trim()) {
      newErrors.email = "Email is required";
    } else if (!emailRegex.test(formData.email)) {
      newErrors.email = "Please enter a valid email address";
    }

    // Name validation
    if (!formData.firstName.trim()) {
      newErrors.firstName = "First name is required";
    }
    if (!formData.lastName.trim()) {
      newErrors.lastName = "Last name is required";
    }

    // Address validation
    if (!formData.address.trim()) {
      newErrors.address = "Address is required";
    }
    if (!formData.city.trim()) {
      newErrors.city = "City is required";
    }
    if (!formData.postalCode.trim()) {
      newErrors.postalCode = "Postal code is required";
    }
    if (!formData.country.trim()) {
      newErrors.country = "Country is required";
    }

    // Card validation
    const cardNumberRegex = /^\d{4}\s?\d{4}\s?\d{4}\s?\d{4}$/;
    if (!formData.cardNumber.trim()) {
      newErrors.cardNumber = "Card number is required";
    } else if (!cardNumberRegex.test(formData.cardNumber.replace(/\s/g, ""))) {
      newErrors.cardNumber = "Please enter a valid card number";
    }

    const expiryRegex = /^(0[1-9]|1[0-2])\/\d{2}$/;
    if (!formData.expiryDate.trim()) {
      newErrors.expiryDate = "Expiry date is required";
    } else if (!expiryRegex.test(formData.expiryDate)) {
      newErrors.expiryDate = "Please enter valid expiry date (MM/YY)";
    }

    const cvvRegex = /^\d{3,4}$/;
    if (!formData.cvv.trim()) {
      newErrors.cvv = "CVV is required";
    } else if (!cvvRegex.test(formData.cvv)) {
      newErrors.cvv = "Please enter valid CVV";
    }

    if (!formData.cardHolder.trim()) {
      newErrors.cardHolder = "Cardholder name is required";
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleInputChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>,
  ) => {
    const { name, value } = e.target;

    // Format card number
    if (name === "cardNumber") {
      const formatted = value
        .replace(/\s/g, "")
        .replace(/(.{4})/g, "$1 ")
        .trim();
      setFormData((prev) => ({ ...prev, [name]: formatted }));
    }
    // Format expiry date
    else if (name === "expiryDate") {
      const formatted = value
        .replace(/\D/g, "")
        .replace(/(\d{2})(\d{2})/, "$1/$2");
      setFormData((prev) => ({ ...prev, [name]: formatted }));
    }
    // Format CVV
    else if (name === "cvv") {
      const formatted = value.replace(/\D/g, "").slice(0, 4);
      setFormData((prev) => ({ ...prev, [name]: formatted }));
    } else {
      setFormData((prev) => ({ ...prev, [name]: value }));
    }

    // Clear error when user starts typing
    if (errors[name as keyof FormErrors]) {
      setErrors((prev) => ({ ...prev, [name]: undefined }));
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!validateForm()) {
      return;
    }

    setIsSubmitting(true);

    try {
      // Simulate API call
      await new Promise((resolve) => setTimeout(resolve, 2000));
      setIsCompleted(true);
      removeFromCart();
    } catch (error) {
      console.error("Error submitting order:", error);
    } finally {
      setIsSubmitting(false);
    }
  };

  if (isCompleted) {
    return (
      <div className="min-h-screen bg-white">
        <div className="container mx-auto px-2 md:px-4 py-20 md:py-32">
          <div className="max-w-md mx-auto text-center">
            <div className="w-16 h-16 bg-koffee-green rounded-full flex items-center justify-center mx-auto mb-6">
              <Check className="w-8 h-8 text-koffee-dark-blue" />
            </div>

            <h1 className="text-2xl md:text-3xl font-bold text-koffee-dark-blue mb-4 font-archivo">
              Order Confirmed!
            </h1>

            <p className="text-koffee-text-gray mb-8">
              Thank you for your order. Your free sample will be shipped to you
              soon.
            </p>

            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link to="/shop">
                <Button className="bg-koffee-purple text-white hover:bg-koffee-purple/90">
                  Continue Shopping
                </Button>
              </Link>
              <Link to="/">
                <Button
                  variant="outline"
                  className="border-koffee-dark-blue text-koffee-dark-blue hover:bg-koffee-dark-blue hover:text-white"
                >
                  Back to Home
                </Button>
              </Link>
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-koffee-gray">
      {/* Header */}
      <div className="bg-white border-b">
        <div className="container mx-auto px-2 md:px-4 py-4">
          <Link
            to="/shop"
            className="inline-flex items-center text-koffee-dark-blue hover:text-koffee-purple transition-colors"
          >
            <ArrowLeft className="w-4 md:w-5 h-4 md:h-5 mr-1 md:mr-2" />
            <span className="text-sm md:text-base">Back to Shop</span>
          </Link>
        </div>
      </div>

      <div className="container mx-auto px-2 md:px-4 py-6 md:py-8">
        <div className="max-w-6xl mx-auto">
          <h1 className="text-2xl md:text-3xl font-bold text-koffee-dark-blue mb-6 md:mb-8 font-archivo text-center">
            Checkout
          </h1>

          <div className="grid lg:grid-cols-2 gap-6 md:gap-8">
            {/* Order Summary */}
            <div className="bg-white rounded-2xl p-4 md:p-6 shadow-md">
              <h2 className="text-xl font-bold text-koffee-dark-blue mb-6">
                Order Summary
              </h2>

              <div className="flex gap-4">
                <div className="w-20 h-20 rounded-xl overflow-hidden flex-shrink-0">
                  <img
                    src={cartItem.product.image}
                    alt={cartItem.product.name}
                    className="w-full h-full object-cover"
                  />
                </div>
                <div className="flex-1">
                  <h3 className="font-semibold text-koffee-dark-blue mb-1">
                    {cartItem.product.name}
                  </h3>
                  <p className="text-sm text-koffee-text-gray mb-2">
                    {cartItem.product.description}
                  </p>
                  <div className="flex justify-between items-center">
                    <span className="text-sm text-koffee-text-gray">
                      Quantity: 1
                    </span>
                    <span className="font-bold text-koffee-dark-blue">
                      <p>0.00$</p>
                    </span>
                  </div>
                </div>
              </div>

              <div className="border-t mt-6 pt-6">
                <div className="flex justify-between items-center text-lg font-bold">
                  <span className="text-koffee-dark-blue">Total</span>
                  <span className="text-koffee-dark-blue"><p>0.00$</p></span>
                </div>
                <p className="text-sm text-koffee-green mt-2">
                  Free Sample - No charge
                </p>
              </div>
            </div>

            {/* Checkout Form */}
            <div className="space-y-6">
              <form onSubmit={handleSubmit} className="space-y-6">
                {/* Contact Information */}
                <div className="bg-white rounded-2xl p-4 md:p-6 shadow-md">
                  <h3 className="text-lg font-bold text-koffee-dark-blue mb-4">
                    Contact Information
                  </h3>

                  <div>
                    <label
                      htmlFor="email"
                      className="block text-sm font-medium text-koffee-dark-blue mb-2"
                    >
                      Email Address
                    </label>
                    <div className="relative">
                      <Mail className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-koffee-text-gray" />
                      <input
                        type="email"
                        id="email"
                        name="email"
                        value={formData.email}
                        onChange={handleInputChange}
                        className={`w-full pl-10 pr-4 py-3 bg-white border rounded-xl focus:outline-none focus:ring-2 transition-colors text-sm ${
                          errors.email
                            ? "border-red-300 focus:ring-red-200"
                            : "border-gray-200 focus:ring-koffee-purple/20 focus:border-koffee-purple"
                        }`}
                        placeholder="Enter your email"
                      />
                    </div>
                    {errors.email && (
                      <p className="mt-1 text-xs text-red-600">
                        {errors.email}
                      </p>
                    )}
                  </div>
                </div>

                {/* Shipping Address */}
                <div className="bg-white rounded-2xl p-4 md:p-6 shadow-md">
                  <h3 className="text-lg font-bold text-koffee-dark-blue mb-4">
                    Shipping Address
                  </h3>

                  <div className="grid grid-cols-2 gap-4 mb-4">
                    <div>
                      <label
                        htmlFor="firstName"
                        className="block text-sm font-medium text-koffee-dark-blue mb-2"
                      >
                        First Name
                      </label>
                      <input
                        type="text"
                        id="firstName"
                        name="firstName"
                        value={formData.firstName}
                        onChange={handleInputChange}
                        className={`w-full px-4 py-3 bg-white border rounded-xl focus:outline-none focus:ring-2 transition-colors text-sm ${
                          errors.firstName
                            ? "border-red-300 focus:ring-red-200"
                            : "border-gray-200 focus:ring-koffee-purple/20 focus:border-koffee-purple"
                        }`}
                        placeholder="First name"
                      />
                      {errors.firstName && (
                        <p className="mt-1 text-xs text-red-600">
                          {errors.firstName}
                        </p>
                      )}
                    </div>

                    <div>
                      <label
                        htmlFor="lastName"
                        className="block text-sm font-medium text-koffee-dark-blue mb-2"
                      >
                        Last Name
                      </label>
                      <input
                        type="text"
                        id="lastName"
                        name="lastName"
                        value={formData.lastName}
                        onChange={handleInputChange}
                        className={`w-full px-4 py-3 bg-white border rounded-xl focus:outline-none focus:ring-2 transition-colors text-sm ${
                          errors.lastName
                            ? "border-red-300 focus:ring-red-200"
                            : "border-gray-200 focus:ring-koffee-purple/20 focus:border-koffee-purple"
                        }`}
                        placeholder="Last name"
                      />
                      {errors.lastName && (
                        <p className="mt-1 text-xs text-red-600">
                          {errors.lastName}
                        </p>
                      )}
                    </div>
                  </div>

                  <div className="mb-4">
                    <label
                      htmlFor="address"
                      className="block text-sm font-medium text-koffee-dark-blue mb-2"
                    >
                      Address
                    </label>
                    <input
                      type="text"
                      id="address"
                      name="address"
                      value={formData.address}
                      onChange={handleInputChange}
                      className={`w-full px-4 py-3 bg-white border rounded-xl focus:outline-none focus:ring-2 transition-colors text-sm ${
                        errors.address
                          ? "border-red-300 focus:ring-red-200"
                          : "border-gray-200 focus:ring-koffee-purple/20 focus:border-koffee-purple"
                      }`}
                      placeholder="Street address"
                    />
                    {errors.address && (
                      <p className="mt-1 text-xs text-red-600">
                        {errors.address}
                      </p>
                    )}
                  </div>

                  <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
                    <div>
                      <label
                        htmlFor="city"
                        className="block text-sm font-medium text-koffee-dark-blue mb-2"
                      >
                        City
                      </label>
                      <input
                        type="text"
                        id="city"
                        name="city"
                        value={formData.city}
                        onChange={handleInputChange}
                        className={`w-full px-4 py-3 bg-white border rounded-xl focus:outline-none focus:ring-2 transition-colors text-sm ${
                          errors.city
                            ? "border-red-300 focus:ring-red-200"
                            : "border-gray-200 focus:ring-koffee-purple/20 focus:border-koffee-purple"
                        }`}
                        placeholder="City"
                      />
                      {errors.city && (
                        <p className="mt-1 text-xs text-red-600">
                          {errors.city}
                        </p>
                      )}
                    </div>

                    <div>
                      <label
                        htmlFor="postalCode"
                        className="block text-sm font-medium text-koffee-dark-blue mb-2"
                      >
                        Postal Code
                      </label>
                      <input
                        type="text"
                        id="postalCode"
                        name="postalCode"
                        value={formData.postalCode}
                        onChange={handleInputChange}
                        className={`w-full px-4 py-3 bg-white border rounded-xl focus:outline-none focus:ring-2 transition-colors text-sm ${
                          errors.postalCode
                            ? "border-red-300 focus:ring-red-200"
                            : "border-gray-200 focus:ring-koffee-purple/20 focus:border-koffee-purple"
                        }`}
                        placeholder="Postal code"
                      />
                      {errors.postalCode && (
                        <p className="mt-1 text-xs text-red-600">
                          {errors.postalCode}
                        </p>
                      )}
                    </div>

                    <div className="col-span-2 md:col-span-1">
                      <label
                        htmlFor="country"
                        className="block text-sm font-medium text-koffee-dark-blue mb-2"
                      >
                        Country
                      </label>
                      <select
                        id="country"
                        name="country"
                        value={formData.country}
                        onChange={handleInputChange}
                        className={`w-full px-4 py-3 bg-white border rounded-xl focus:outline-none focus:ring-2 transition-colors text-sm ${
                          errors.country
                            ? "border-red-300 focus:ring-red-200"
                            : "border-gray-200 focus:ring-koffee-purple/20 focus:border-koffee-purple"
                        }`}
                      >
                        <option value="">Select country</option>
                        <option value="US">United States</option>
                        <option value="CA">Canada</option>
                        <option value="UK">United Kingdom</option>
                        <option value="DE">Germany</option>
                        <option value="FR">France</option>
                        <option value="IT">Italy</option>
                        <option value="ES">Spain</option>
                        <option value="AU">Australia</option>
                        <option value="JP">Japan</option>
                        <option value="other">Other</option>
                      </select>
                      {errors.country && (
                        <p className="mt-1 text-xs text-red-600">
                          {errors.country}
                        </p>
                      )}
                    </div>
                  </div>
                </div>

                {/* Payment Information */}
                <div className="bg-white rounded-2xl p-4 md:p-6 shadow-md">
                  <h3 className="text-lg font-bold text-koffee-dark-blue mb-4">
                    Payment Information
                  </h3>

                  <div className="mb-4">
                    <label
                      htmlFor="cardNumber"
                      className="block text-sm font-medium text-koffee-dark-blue mb-2"
                    >
                      Card Number
                    </label>
                    <div className="relative">
                      <CreditCard className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-koffee-text-gray" />
                      <input
                        type="text"
                        id="cardNumber"
                        name="cardNumber"
                        value={formData.cardNumber}
                        onChange={handleInputChange}
                        maxLength={19}
                        className={`w-full pl-10 pr-20 py-3 bg-white border rounded-xl focus:outline-none focus:ring-2 transition-colors text-sm ${
                          errors.cardNumber
                            ? "border-red-300 focus:ring-red-200"
                            : "border-gray-200 focus:ring-koffee-purple/20 focus:border-koffee-purple"
                        }`}
                        placeholder="1234 5678 9012 3456"
                      />
                      {/* Card Icons */}
                      <div className="absolute right-3 top-1/2 transform -translate-y-1/2 flex gap-1">
                        <img
                          src="data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iMzIiIGhlaWdodD0iMjAiIHZpZXdCb3g9IjAgMCAzMiAyMCIgZmlsbD0ibm9uZSIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj4KPHJlY3Qgd2lkdGg9IjMyIiBoZWlnaHQ9IjIwIiByeD0iNCIgZmlsbD0iI0VCMDAxQiIvPgo8cGF0aCBkPSJNMTIuMDggMTQuMjJIMTAuNzJMMTEuNCA2LjI1SDEyLjc2TDEyLjA4IDE0LjIyWk0xOC4yNCA2LjUzQzE3Ljg4IDYuMzcgMTcuMjggNi4yIDE2LjUyIDYuMkMxNS4wNCA2LjIgMTQgNi45MSAxMy45OSA3Ljk1QzEzLjk5IDguNzIgMTQuNjQgOS4xNSAxNS4xNCA5LjQzQzE1LjY2IDkuNzIgMTUuODQgOS45MiAxNS44NCAxMC4yQzE1LjgzIDEwLjY0IDE1LjMxIDEwLjg0IDE0LjgyIDEwLjg0QzE0LjE0IDEwLjg0IDEzLjc4IDEwLjY5IDEzLjI0IDEwLjQ1TDEzIDEwLjMzTDEyLjc3IDExLjkzQzEzLjE5IDEyLjEyIDEzLjk1IDEyLjI3IDE0Ljc0IDEyLjI3QzE2LjMyIDEyLjI3IDE3LjM1IDExLjU3IDE3LjM2IDEwLjQ2QzE3LjM2IDkuODUgMTcuMDEgOS40MSAxNi4yIDkuMDlDMTUuNzQgOC44NSAxNS40NiA4LjY3IDE1LjQ2IDguMzlDMTUuNDYgOC4xNCAxNS43NiA3Ljg4IDE2LjQzIDcuODhDMTcgNy44NyAxNy40MyA4LjAyIDE3Ljc3IDguMTlMMTcuOTYgOC4yOUwxOC4yNCA2LjUzWk0yMy40IDEyLjIxQzIzLjY4IDEyLjIxIDIzLjk0IDEyLjIxIDI0LjE2IDEyLjIxTDI1LjIgNi4yNEgyNC4wNEMyMy43IDYuMjQgMjMuNDMgNi4zNSAyMy4yOSA2LjcyTDIwLjc2IDEyLjIxSDIyLjQzQzIyLjQzIDEyLjIxIDIyLjczIDExLjM2IDIyLjggMTEuMTZIMjQuNzZMMjMuNCAxMi4yMVpNMjMuMTYgMTAuMTFIMjQuNDFMMjMuNzkgOC4xOUwyMy4xNiAxMC4xMVpNMTEuMTYgNi4yNUw5LjcgMTAuODhMOS42IDEwLjQ0TDkuMDcgNy4zOUM4Ljk0IDYuOSA4LjUgNi41OSA4IDYuMzhMMOS4yOCAxMi4yMUgxMC45NkwxMi44OCA2LjI1SDExLjE2WiIgZmlsbD0id2hpdGUiLz4KPC9zdmc+"
                          alt="Visa"
                          className="w-5 h-5 border border-white"
                          style={{ margin: "-2px -3px -7px 0" }}
                        />
                        <img
                          src="data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iMzIiIGhlaWdodD0iMjAiIHZpZXdCb3g9IjAgMCAzMiAyMCIgZmlsbD0ibm9uZSIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj4KPHJlY3Qgd2lkdGg9IjMyIiBoZWlnaHQ9IjIwIiByeD0iNCIgZmlsbD0iI0ZGNUYwMCIvPgo8cGF0aCBkPSJNMTYgMTMuNzJDMTQuOTIgMTMuNzIgMTQgMTIuODEgMTQgMTEuNzJDMTQgMTAuNjMgMTQuOTIgOS43MiAxNiA5LjcyQzE3LjA4IDkuNzIgMTggMTAuNjMgMTggMTEuNzJDMTggMTIuODEgMTcuMDggMTMuNzIgMTYgMTMuNzJaTTE0LjEyIDEyLjY0QzE0LjEyIDEzLjE0IDE0LjUyIDEzLjU0IDE1LjAyIDEzLjU0SDE2Ljk4QzE3LjQ4IDEzLjU0IDE3Ljg4IDEzLjE0IDE3Ljg4IDEyLjY0VjEwLjhDMTcuODggMTAuMyAxNy40OCA5LjkgMTYuOTggOS45SDE1LjAyQzE0LjUyIDkuOSAxNC4xMiAxMC4zIDE0LjEyIDEwLjhWMTIuNjRaIiBmaWxsPSJ3aGl0ZSIvPgo8L3N2Zz4="
                          alt="Mastercard"
                          className="w-6 h-4 bg-white border border-gray-100"
                          style={{ color: "rgb(40, 50, 79)" }}
                        />
                      </div>
                    </div>
                    {errors.cardNumber && (
                      <p className="mt-1 text-xs text-red-600">
                        {errors.cardNumber}
                      </p>
                    )}
                  </div>

                  <div className="grid grid-cols-3 gap-4 mb-4">
                    <div className="col-span-2">
                      <label
                        htmlFor="expiryDate"
                        className="block text-sm font-medium text-koffee-dark-blue mb-2"
                      >
                        Expiry Date
                      </label>
                      <input
                        type="text"
                        id="expiryDate"
                        name="expiryDate"
                        value={formData.expiryDate}
                        onChange={handleInputChange}
                        maxLength={5}
                        className={`w-full px-4 py-3 bg-white border rounded-xl focus:outline-none focus:ring-2 transition-colors text-sm ${
                          errors.expiryDate
                            ? "border-red-300 focus:ring-red-200"
                            : "border-gray-200 focus:ring-koffee-purple/20 focus:border-koffee-purple"
                        }`}
                        placeholder="MM/YY"
                      />
                      {errors.expiryDate && (
                        <p className="mt-1 text-xs text-red-600">
                          {errors.expiryDate}
                        </p>
                      )}
                    </div>

                    <div>
                      <label
                        htmlFor="cvv"
                        className="block text-sm font-medium text-koffee-dark-blue mb-2"
                      >
                        CVV
                      </label>
                      <input
                        type="text"
                        id="cvv"
                        name="cvv"
                        value={formData.cvv}
                        onChange={handleInputChange}
                        maxLength={4}
                        className={`w-full px-4 py-3 bg-white border rounded-xl focus:outline-none focus:ring-2 transition-colors text-sm ${
                          errors.cvv
                            ? "border-red-300 focus:ring-red-200"
                            : "border-gray-200 focus:ring-koffee-purple/20 focus:border-koffee-purple"
                        }`}
                        placeholder="123"
                      />
                      {errors.cvv && (
                        <p className="mt-1 text-xs text-red-600">
                          {errors.cvv}
                        </p>
                      )}
                    </div>
                  </div>

                  <div>
                    <label
                      htmlFor="cardHolder"
                      className="block text-sm font-medium text-koffee-dark-blue mb-2"
                    >
                      Cardholder Name
                    </label>
                    <input
                      type="text"
                      id="cardHolder"
                      name="cardHolder"
                      value={formData.cardHolder}
                      onChange={handleInputChange}
                      className={`w-full px-4 py-3 bg-white border rounded-xl focus:outline-none focus:ring-2 transition-colors text-sm ${
                        errors.cardHolder
                          ? "border-red-300 focus:ring-red-200"
                          : "border-gray-200 focus:ring-koffee-purple/20 focus:border-koffee-purple"
                      }`}
                      placeholder="Name on card"
                    />
                    {errors.cardHolder && (
                      <p className="mt-1 text-xs text-red-600">
                        {errors.cardHolder}
                      </p>
                    )}
                  </div>
                </div>

                {/* Submit Button */}
                <Button
                  type="submit"
                  disabled={isSubmitting}
                  className="w-full bg-koffee-green text-koffee-dark-blue hover:bg-koffee-green/90 py-4 text-lg font-semibold disabled:opacity-50 disabled:cursor-not-allowed shadow-md"
                >
                  {isSubmitting ? (
                    <span className="flex items-center justify-center gap-2">
                      <div className="w-5 h-5 border-2 border-koffee-dark-blue border-t-transparent rounded-full animate-spin"></div>
                      Processing...
                    </span>
                  ) : (
                    "Confirm Order"
                  )}
                </Button>
              </form>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
