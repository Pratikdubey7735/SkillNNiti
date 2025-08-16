import React, { useState, useEffect, useRef } from "react";
import {
  Moon,
  Sun,
  Menu,
  X,
  Users,
  Calculator,
  TrendingUp,
  Settings,
  Building2,
  ChevronRight,
  Star,
  Mail,
  Phone,
  MessageCircle,
  BarChart3,
  PieChart,
  Activity,
  ArrowUp,
  Target,
  CheckCircle,
  Briefcase,
  DollarSign,
  Zap,
  Globe,
  Clock,
  Award,
  Shield,
  Layers,
  FileText,
  HelpCircle,
  Calendar,
  Clipboard,
  CreditCard,
  Database,
  BookOpen,
  LifeBuoy,
  UserPlus,
  FileDigit,
  FileSearch,
  FileBarChart2,
  FileSpreadsheet,
  FileInput,
  FileOutput,
  FilePlus2,
  FileMinus2,
  XCircle,
} from "lucide-react";
import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer,
  PieChart as RechartsPieChart,
  Pie,
  Cell,
  BarChart,
  Bar,
} from "recharts";
import { motion, AnimatePresence } from "framer-motion";

const SkillNNitiWebsite = () => {
  const [darkMode, setDarkMode] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [chatOpen, setChatOpen] = useState(false);
  const [activeService, setActiveService] = useState(0);
  const [activeTab, setActiveTab] = useState("overview");
  const [activeFAQ, setActiveFAQ] = useState(null);
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    message: "",
  });
  const [submissionState, setSubmissionState] = useState({
    isSubmitting: false,
    isSuccess: false,
    isError: false,
    message: "",
  });
  const [activeTestimonial, setActiveTestimonial] = useState(0);
  const [chatMessages, setChatMessages] = useState([
    {
      sender: "bot",
      text: "Hello! I'm here to help you learn more about SkillNNiti's services. How can I assist you today?",
    },
  ]);
  const [chatInput, setChatInput] = useState("");
  const formRef = useRef(null);
  const chatContainerRef = useRef(null);

  // Sample data for charts
  const growthData = [
    { month: "Jan", revenue: 40, growth: 20 },
    { month: "Feb", revenue: 45, growth: 25 },
    { month: "Mar", revenue: 52, growth: 30 },
    { month: "Apr", revenue: 48, growth: 28 },
    { month: "May", revenue: 61, growth: 35 },
    { month: "Jun", revenue: 70, growth: 40 },
  ];

  const serviceDistribution = [
    { name: "Advisors", value: 25, color: "#3B82F6" },
    { name: "Finance", value: 30, color: "#10B981" },
    { name: "Capital", value: 20, color: "#F59E0B" },
    { name: "Automate", value: 15, color: "#8B5CF6" },
    { name: "Consulting", value: 10, color: "#EF4444" },
  ];

  const performanceData = [
    { category: "Client Satisfaction", score: 95 },
    { category: "Project Delivery", score: 88 },
    { category: "ROI Achievement", score: 92 },
    { category: "Process Efficiency", score: 85 },
  ];

  const services = [
    {
      icon: <Users className="w-8 h-8" />,
      title: "SkillNNiti Advisors",
      subtitle: "Strategy & Growth",
      description:
        "Strategy, business planning, fundraising support, and decision guidance for scaling businesses.",
      features: [
        "Strategic Planning",
        "Fundraising Support",
        "Growth Advisory",
        "Market Analysis",
      ],
      documents: [
        {
          name: "Business Plan Template",
          icon: <FileText className="w-5 h-5" />,
        },
        { name: "Pitch Deck Guide", icon: <FileSearch className="w-5 h-5" /> },
        {
          name: "Market Research Report",
          icon: <FileBarChart2 className="w-5 h-5" />,
        },
      ],
    },
    {
      icon: <Calculator className="w-8 h-8" />,
      title: "SkillNNiti Finance",
      subtitle: "Accounting & CFO Ops",
      description:
        "Comprehensive financial management, virtual CFO services, and cost optimization strategies.",
      features: [
        "Virtual CFO Services",
        "Financial Planning",
        "MIS Reports",
        "Cost Optimization",
      ],
      documents: [
        {
          name: "Financial Model Template",
          icon: <FileSpreadsheet className="w-5 h-5" />,
        },
        { name: "Budget Planner", icon: <FileInput className="w-5 h-5" /> },
        {
          name: "Tax Compliance Guide",
          icon: <FileOutput className="w-5 h-5" />,
        },
      ],
    },
    {
      icon: <TrendingUp className="w-8 h-8" />,
      title: "SkillNNiti Capital",
      subtitle: "Equity & Trading",
      description:
        "Investment insights, portfolio management, and trading education for wealth creation.",
      features: [
        "Portfolio Management",
        "Trading Education",
        "Market Research",
        "Investment Advisory",
      ],
      documents: [
        {
          name: "Investment Checklist",
          icon: <FilePlus2 className="w-5 h-5" />,
        },
        {
          name: "Risk Assessment Guide",
          icon: <FileMinus2 className="w-5 h-5" />,
        },
        { name: "Portfolio Tracker", icon: <FileDigit className="w-5 h-5" /> },
      ],
    },
    {
      icon: <Settings className="w-8 h-8" />,
      title: "SkillNNiti Automate",
      subtitle: "Process & Tech Tools",
      description:
        "Business process automation, CRM/ERP implementation, and digital transformation.",
      features: [
        "Process Automation",
        "CRM/ERP Setup",
        "Digital Tools",
        "System Integration",
      ],
      documents: [
        { name: "Automation Roadmap", icon: <FileText className="w-5 h-5" /> },
        {
          name: "Tool Comparison Sheet",
          icon: <FileSearch className="w-5 h-5" />,
        },
        {
          name: "Implementation Checklist",
          icon: <FileBarChart2 className="w-5 h-5" />,
        },
      ],
    },
    {
      icon: <Building2 className="w-8 h-8" />,
      title: "SkillNNiti Consulting",
      subtitle: "Business Operations",
      description:
        "Operations optimization, team structuring, and comprehensive business consulting.",
      features: [
        "Operations Audit",
        "Team Structuring",
        "SOP Development",
        "Performance Optimization",
      ],
      documents: [
        { name: "SOP Template", icon: <FileText className="w-5 h-5" /> },
        {
          name: "Org Structure Guide",
          icon: <FileSearch className="w-5 h-5" />,
        },
        { name: "KPI Dashboard", icon: <FileBarChart2 className="w-5 h-5" /> },
      ],
    },
  ];

  const testimonials = [
    {
      name: "Rajesh Kumar",
      company: "TechStart Solutions",
      text: "SkillNNiti transformed our financial processes and helped us secure Series A funding within 6 months of engagement. Their strategic insights were invaluable.",
      rating: 5,
      avatar: "https://randomuser.me/api/portraits/men/32.jpg",
    },
    {
      name: "Priya Sharma",
      company: "GrowthCo",
      text: "Their automation solutions increased our operational efficiency by 40% while reducing costs. The implementation was seamless with their expert guidance.",
      rating: 5,
      avatar: "https://randomuser.me/api/portraits/women/44.jpg",
    },
    {
      name: "Amit Patel",
      company: "Scale Ventures",
      text: "Excellent strategic guidance that directly contributed to our market expansion. We've seen a 75% increase in revenue since working with SkillNNiti.",
      rating: 5,
      avatar: "https://randomuser.me/api/portraits/men/75.jpg",
    },
  ];

  const faqs = [
    {
      question: "What industries do you specialize in?",
      answer:
        "We work with growth-stage businesses across sectors including technology, e-commerce, manufacturing, and professional services. Our methodologies are adaptable to various industries.",
      icon: <Briefcase className="w-5 h-5" />,
    },
    {
      question: "How do you measure success for clients?",
      answer:
        "We establish clear KPIs at engagement start, tracking metrics like revenue growth, operational efficiency, funding success, and process improvements through regular reporting.",
      icon: <BarChart3 className="w-5 h-5" />,
    },
    {
      question: "What's your typical engagement duration?",
      answer:
        "Most engagements range 6-18 months depending on objectives. Strategy projects may be shorter (3-6 months) while operational implementations typically take longer.",
      icon: <Clock className="w-5 h-5" />,
    },
  ];

  const resources = [
    {
      title: "Growth Strategy Template",
      description:
        "Comprehensive template to develop your 12-month growth plan",
      icon: <FileText className="w-6 h-6 text-blue-500" />,
      category: "Strategy",
    },
    {
      title: "Financial Model Kit",
      description:
        "Excel-based financial model for startups and growing businesses",
      icon: <FileSpreadsheet className="w-6 h-6 text-green-500" />,
      category: "Finance",
    },
  ];

  const teamMembers = [
    {
      name: "Vikram Sharma",
      role: "Founder & CEO",
      bio: "Former CFO with 15+ years in financial strategy and business scaling",
      avatar: "https://randomuser.me/api/portraits/men/42.jpg",
    },
    {
      name: "Ananya Patel",
      role: "Head of Finance",
      bio: "Chartered Accountant with expertise in startup finance and fundraising",
      avatar: "https://randomuser.me/api/portraits/women/63.jpg",
    },
  ];

  useEffect(() => {
    // Auto-rotate testimonials
    const interval = setInterval(() => {
      setActiveTestimonial((prev) => (prev + 1) % testimonials.length);
    }, 5000);
    return () => clearInterval(interval);
  }, [testimonials.length]);

  useEffect(() => {
    // Scroll chat to bottom when new messages arrive
    if (chatContainerRef.current) {
      chatContainerRef.current.scrollTop =
        chatContainerRef.current.scrollHeight;
    }
  }, [chatMessages]);

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  // Updated handleSubmit function - replace the existing one in your React component

  const handleSubmit = async (e) => {
    e.preventDefault();

    setSubmissionState({
      isSubmitting: true,
      isSuccess: false,
      isError: false,
      message: "Submitting your form...",
    });

    try {
      const formDataToSend = new URLSearchParams();
      formDataToSend.append("name", formData.name);
      formDataToSend.append("email", formData.email);
      formDataToSend.append("phone", formData.phone);
      formDataToSend.append("message", formData.message);
      formDataToSend.append("timestamp", new Date().toISOString());

      const response = await fetch(
        "https://script.google.com/macros/s/AKfycbxVRPcN2lj1GNhRT4zgHcRzqUBCkqxSvqnXyRlW08PKIaLfhC95f-plLlXObZdCq5JM/exec",
        {
          method: "POST",
          headers: {
            "Content-Type": "application/x-www-form-urlencoded",
          },
          body: formDataToSend.toString(),
          mode: "no-cors", // Changed from 'cors' to 'no-cors'
        }
      );

      // With no-cors mode, we can't read the response
      // So we assume success if no error is thrown
      console.log("Form submitted successfully");

      setSubmissionState({
        isSubmitting: false,
        isSuccess: true,
        isError: false,
        message: "Thank you! Your message has been submitted successfully.",
      });

      // Reset form
      setFormData({
        name: "",
        email: "",
        phone: "",
        message: "",
      });

      // Auto-hide success message after 5 seconds
      setTimeout(() => {
        setSubmissionState((prev) => ({ ...prev, isSuccess: false }));
      }, 5000);
    } catch (error) {
      console.error("Error:", error);
      setSubmissionState({
        isSubmitting: false,
        isSuccess: false,
        isError: true,
        message:
          "Failed to submit form. Please try again or contact us directly.",
      });

      // Try fallback to mailto if Google Sheets fails
      try {
        const subject = encodeURIComponent(
          "Contact Form Submission - SkillNNiti"
        );
        const body = encodeURIComponent(
          `Name: ${formData.name}\n` +
            `Email: ${formData.email}\n` +
            `Phone: ${formData.phone}\n` +
            `Message: ${formData.message}`
        );

        window.location.href = `mailto:contact@skillnniti.com?subject=${subject}&body=${body}`;
      } catch (mailtoError) {
        console.error("Mailto error:", mailtoError);
      }
    }
  };

  const toggleFAQ = (index) => {
    setActiveFAQ(activeFAQ === index ? null : index);
  };

  const handleChatSubmit = (e) => {
    e.preventDefault();
    if (!chatInput.trim()) return;

    // Add user message
    const newMessage = { sender: "user", text: chatInput };
    setChatMessages((prev) => [...prev, newMessage]);
    setChatInput("");

    // Simulate bot response after delay
    setTimeout(() => {
      const responses = [
        "I'd be happy to help with that. Our team specializes in business strategy and financial consulting.",
        "For more details about our services, you can visit our website or schedule a consultation.",
        "We offer comprehensive solutions for growing businesses. What specific area are you interested in?",
        "Our typical response time is within 24 hours for consultation requests.",
      ];
      const botResponse =
        responses[Math.floor(Math.random() * responses.length)];
      setChatMessages((prev) => [
        ...prev,
        { sender: "bot", text: botResponse },
      ]);
    }, 1000);
  };

  const handleBookConsultation = () => {
    // Scroll to contact form
    const contactSection = document.getElementById("contact");
    if (contactSection) {
      contactSection.scrollIntoView({ behavior: "smooth" });
    }
  };

  const handleWhatsAppClick = () => {
    // Replace with your WhatsApp number
    window.open("https://wa.me/917052213076", "_blank");
  };

  // Animation variants
  const fadeInUp = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.6 } },
  };

  const staggerContainer = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
      },
    },
  };

  return (
    <div
      className={`min-h-screen transition-colors duration-300 ${
        darkMode ? "dark bg-gray-900" : "bg-white"
      }`}
    >
      {/* Navigation */}
      <nav
        className={`fixed top-0 w-full z-50 transition-all duration-300 ${
          darkMode ? "bg-gray-900/95" : "bg-white/95"
        } backdrop-blur-sm border-b ${
          darkMode ? "border-gray-800" : "border-gray-200"
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <div className="flex items-center space-x-2">
              <motion.div
                initial={{ scale: 0.8 }}
                animate={{ scale: 1 }}
                transition={{ duration: 0.5 }}
                className="w-8 h-8 bg-gradient-to-r from-blue-600 to-purple-600 rounded-lg flex items-center justify-center"
              >
                <span className="text-white font-bold text-sm">SN</span>
              </motion.div>
              <span
                className={`text-xl font-bold ${
                  darkMode ? "text-white" : "text-gray-900"
                }`}
              >
                SkillNNiti
              </span>
            </div>

            <div className="hidden md:flex items-center space-x-8">
              <a
                href="#services"
                className={`hover:text-blue-600 transition-colors ${
                  darkMode ? "text-gray-300" : "text-gray-700"
                }`}
              >
                Services
              </a>
              <a
                href="#about"
                className={`hover:text-blue-600 transition-colors ${
                  darkMode ? "text-gray-300" : "text-gray-700"
                }`}
              >
                About
              </a>
              <a
                href="#resources"
                className={`hover:text-blue-600 transition-colors ${
                  darkMode ? "text-gray-300" : "text-gray-700"
                }`}
              >
                Resources
              </a>
              <a
                href="#testimonials"
                className={`hover:text-blue-600 transition-colors ${
                  darkMode ? "text-gray-300" : "text-gray-700"
                }`}
              >
                Testimonials
              </a>
              <a
                href="#contact"
                className={`hover:text-blue-600 transition-colors ${
                  darkMode ? "text-gray-300" : "text-gray-700"
                }`}
              >
                Contact
              </a>
              <button
                onClick={() => setDarkMode(!darkMode)}
                className={`p-2 rounded-lg transition-colors ${
                  darkMode
                    ? "bg-gray-800 text-yellow-400"
                    : "bg-gray-100 text-gray-700"
                }`}
              >
                {darkMode ? (
                  <Sun className="w-5 h-5" />
                ) : (
                  <Moon className="w-5 h-5" />
                )}
              </button>
            </div>

            <div className="md:hidden flex items-center space-x-2">
              <button
                onClick={() => setDarkMode(!darkMode)}
                className={`p-2 rounded-lg transition-colors ${
                  darkMode
                    ? "bg-gray-800 text-yellow-400"
                    : "bg-gray-100 text-gray-700"
                }`}
              >
                {darkMode ? (
                  <Sun className="w-5 h-5" />
                ) : (
                  <Moon className="w-5 h-5" />
                )}
              </button>
              <button
                onClick={() => setMenuOpen(!menuOpen)}
                className={`p-2 rounded-lg transition-colors ${
                  darkMode ? "text-white" : "text-gray-900"
                }`}
              >
                {menuOpen ? (
                  <X className="w-6 h-6" />
                ) : (
                  <Menu className="w-6 h-6" />
                )}
              </button>
            </div>
          </div>
        </div>

        {/* Mobile Menu */}
        {menuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className={`md:hidden ${
              darkMode ? "bg-gray-900" : "bg-white"
            } border-t ${darkMode ? "border-gray-800" : "border-gray-200"}`}
          >
            <div className="px-4 py-2 space-y-1">
              <a
                href="#services"
                className={`block px-3 py-2 rounded-md hover:bg-gray-100 ${
                  darkMode ? "text-gray-300 hover:bg-gray-800" : "text-gray-700"
                }`}
              >
                Services
              </a>
              <a
                href="#about"
                className={`block px-3 py-2 rounded-md hover:bg-gray-100 ${
                  darkMode ? "text-gray-300 hover:bg-gray-800" : "text-gray-700"
                }`}
              >
                About
              </a>
              <a
                href="#resources"
                className={`block px-3 py-2 rounded-md hover:bg-gray-100 ${
                  darkMode ? "text-gray-300 hover:bg-gray-800" : "text-gray-700"
                }`}
              >
                Resources
              </a>
              <a
                href="#testimonials"
                className={`block px-3 py-2 rounded-md hover:bg-gray-100 ${
                  darkMode ? "text-gray-300 hover:bg-gray-800" : "text-gray-700"
                }`}
              >
                Testimonials
              </a>
              <a
                href="#contact"
                className={`block px-3 py-2 rounded-md hover:bg-gray-100 ${
                  darkMode ? "text-gray-300 hover:bg-gray-800" : "text-gray-700"
                }`}
              >
                Contact
              </a>
            </div>
          </motion.div>
        )}
      </nav>

      {/* Hero Section */}
      <section
        id="hero"
        className={`pt-16 min-h-screen flex items-center ${
          darkMode
            ? "bg-gradient-to-br from-gray-900 via-blue-900 to-purple-900"
            : "bg-gradient-to-br from-blue-50 via-white to-purple-50"
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
          <motion.div
            initial="hidden"
            animate="visible"
            variants={staggerContainer}
            className="grid lg:grid-cols-2 gap-12 items-center"
          >
            <motion.div variants={fadeInUp} className="space-y-8">
              <div
                className={`inline-flex items-center px-4 py-2 rounded-full ${
                  darkMode
                    ? "bg-blue-900/50 text-blue-300"
                    : "bg-blue-100 text-blue-700"
                } text-sm font-medium animate-pulse`}
              >
                <Target className="w-4 h-4 mr-2" />
                Strategic Capabilities for Modern Business
              </div>

              <h1
                className={`text-5xl lg:text-7xl font-bold leading-tight ${
                  darkMode ? "text-white" : "text-gray-900"
                }`}
              >
                Skill
                <span className="bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
                  NNiti
                </span>
              </h1>

              <p
                className={`text-xl leading-relaxed ${
                  darkMode ? "text-gray-300" : "text-gray-600"
                }`}
              >
                Empowering growth-stage businesses with comprehensive finance,
                strategy, automation, and compliance solutions that drive
                measurable results.
              </p>

              <div className="flex flex-col sm:flex-row gap-4">
                <motion.button
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  onClick={handleBookConsultation}
                  className="bg-gradient-to-r from-blue-600 to-purple-600 text-white px-8 py-4 rounded-lg hover:from-blue-700 hover:to-purple-700 transition-all duration-300 flex items-center justify-center group"
                >
                  Book Free Consultation
                  <ChevronRight className="w-5 h-5 ml-2 group-hover:translate-x-1 transition-transform" />
                </motion.button>
                <motion.button
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  onClick={handleWhatsAppClick}
                  className={`px-8 py-4 rounded-lg border-2 transition-all duration-300 flex items-center justify-center ${
                    darkMode
                      ? "border-gray-600 text-white hover:bg-gray-800"
                      : "border-gray-300 text-gray-700 hover:bg-gray-50"
                  }`}
                >
                  <MessageCircle className="w-5 h-5 mr-2" />
                  WhatsApp Us
                </motion.button>
              </div>

              <div className="flex items-center space-x-8 pt-8">
                <div className="text-center">
                  <div
                    className={`text-3xl font-bold ${
                      darkMode ? "text-white" : "text-gray-900"
                    }`}
                  >
                    50+
                  </div>
                  <div
                    className={`text-sm ${
                      darkMode ? "text-gray-400" : "text-gray-600"
                    }`}
                  >
                    Clients Served
                  </div>
                </div>
                <div className="text-center">
                  <div
                    className={`text-3xl font-bold ${
                      darkMode ? "text-white" : "text-gray-900"
                    }`}
                  >
                    95%
                  </div>
                  <div
                    className={`text-sm ${
                      darkMode ? "text-gray-400" : "text-gray-600"
                    }`}
                  >
                    Satisfaction Rate
                  </div>
                </div>
                <div className="text-center">
                  <div
                    className={`text-3xl font-bold ${
                      darkMode ? "text-white" : "text-gray-900"
                    }`}
                  >
                    24/7
                  </div>
                  <div
                    className={`text-sm ${
                      darkMode ? "text-gray-400" : "text-gray-600"
                    }`}
                  >
                    Support
                  </div>
                </div>
              </div>
            </motion.div>

            <motion.div variants={fadeInUp} className="relative">
              <div
                className={`p-6 rounded-2xl ${
                  darkMode ? "bg-gray-800/50" : "bg-white/50"
                } backdrop-blur-sm border ${
                  darkMode ? "border-gray-700" : "border-gray-200"
                }`}
              >
                <h3
                  className={`text-lg font-semibold mb-4 ${
                    darkMode ? "text-white" : "text-gray-900"
                  }`}
                >
                  Business Growth Metrics
                </h3>
                <ResponsiveContainer width="100%" height={300}>
                  <LineChart
                    data={growthData}
                    margin={{ top: 5, right: 30, left: 20, bottom: 5 }}
                  >
                    <CartesianGrid
                      strokeDasharray="3 3"
                      stroke={darkMode ? "#374151" : "#E5E7EB"}
                    />
                    <XAxis
                      dataKey="month"
                      stroke={darkMode ? "#9CA3AF" : "#6B7280"}
                      tick={{ fill: darkMode ? "#9CA3AF" : "#6B7280" }}
                    />
                    <YAxis
                      stroke={darkMode ? "#9CA3AF" : "#6B7280"}
                      tick={{ fill: darkMode ? "#9CA3AF" : "#6B7280" }}
                    />
                    <Tooltip
                      contentStyle={{
                        backgroundColor: darkMode ? "#1F2937" : "#FFFFFF",
                        border: `1px solid ${darkMode ? "#374151" : "#E5E7EB"}`,
                        borderRadius: "8px",
                        color: darkMode ? "#F3F4F6" : "#111827",
                      }}
                      itemStyle={{ color: darkMode ? "#F3F4F6" : "#111827" }}
                    />
                    <Legend />
                    <Line
                      type="monotone"
                      dataKey="revenue"
                      name="Revenue (in lakhs)"
                      stroke="#3B82F6"
                      strokeWidth={3}
                      dot={{ fill: "#3B82F6", strokeWidth: 2, r: 6 }}
                      activeDot={{ r: 8 }}
                      animationDuration={2000}
                    />
                    <Line
                      type="monotone"
                      dataKey="growth"
                      name="Growth (%)"
                      stroke="#10B981"
                      strokeWidth={3}
                      dot={{ fill: "#10B981", strokeWidth: 2, r: 6 }}
                      activeDot={{ r: 8 }}
                      animationDuration={2000}
                    />
                  </LineChart>
                </ResponsiveContainer>
              </div>
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* Services Section */}
      <section
        id="services"
        className={`py-20 ${darkMode ? "bg-gray-900" : "bg-gray-50"}`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial="hidden"
            animate="visible"
            variants={staggerContainer}
          >
            <motion.div variants={fadeInUp} className="text-center mb-16">
              <h2
                className={`text-4xl lg:text-5xl font-bold mb-4 ${
                  darkMode ? "text-white" : "text-gray-900"
                }`}
              >
                Our Service Verticals
              </h2>
              <p
                className={`text-xl ${
                  darkMode ? "text-gray-400" : "text-gray-600"
                } max-w-3xl mx-auto`}
              >
                Comprehensive solutions across five key business verticals
                designed to accelerate your growth
              </p>
            </motion.div>

            <motion.div
              variants={fadeInUp}
              className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 mb-16"
            >
              {services.map((service, index) => (
                <motion.div
                  key={index}
                  whileHover={{ y: -10 }}
                  className={`group p-8 rounded-2xl transition-all duration-300 cursor-pointer ${
                    darkMode
                      ? "bg-gray-800 hover:bg-gray-750 border border-gray-700"
                      : "bg-white hover:shadow-xl border border-gray-200"
                  }`}
                  onClick={() => setActiveService(index)}
                >
                  <div
                    className={`w-16 h-16 rounded-xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform ${
                      activeService === index
                        ? "bg-gradient-to-r from-blue-600 to-purple-600 text-white"
                        : darkMode
                        ? "bg-gray-700 text-gray-300"
                        : "bg-gray-100 text-gray-600"
                    }`}
                  >
                    {service.icon}
                  </div>

                  <h3
                    className={`text-xl font-bold mb-2 ${
                      darkMode ? "text-white" : "text-gray-900"
                    }`}
                  >
                    {service.title}
                  </h3>
                  <p
                    className={`text-sm font-medium mb-3 ${
                      darkMode ? "text-blue-400" : "text-blue-600"
                    }`}
                  >
                    {service.subtitle}
                  </p>
                  <p
                    className={`${
                      darkMode ? "text-gray-400" : "text-gray-600"
                    } mb-4`}
                  >
                    {service.description}
                  </p>

                  <div className="space-y-2">
                    {service.features.map((feature, idx) => (
                      <div key={idx} className="flex items-center">
                        <CheckCircle className="w-4 h-4 text-green-500 mr-2 flex-shrink-0" />
                        <span
                          className={`text-sm ${
                            darkMode ? "text-gray-300" : "text-gray-700"
                          }`}
                        >
                          {feature}
                        </span>
                      </div>
                    ))}
                  </div>
                </motion.div>
              ))}
            </motion.div>

            {/* Service Details Section */}
            <motion.div
              variants={fadeInUp}
              className={`p-8 rounded-2xl mb-16 ${
                darkMode ? "bg-gray-800" : "bg-white"
              } border ${darkMode ? "border-gray-700" : "border-gray-200"}`}
            >
              <div className="flex flex-wrap border-b mb-6">
                <button
                  className={`px-4 py-2 font-medium ${
                    activeTab === "overview"
                      ? darkMode
                        ? "text-blue-400 border-b-2 border-blue-400"
                        : "text-blue-600 border-b-2 border-blue-600"
                      : darkMode
                      ? "text-gray-400"
                      : "text-gray-600"
                  }`}
                  onClick={() => setActiveTab("overview")}
                >
                  Overview
                </button>
                <button
                  className={`px-4 py-2 font-medium ${
                    activeTab === "documents"
                      ? darkMode
                        ? "text-blue-400 border-b-2 border-blue-400"
                        : "text-blue-600 border-b-2 border-blue-600"
                      : darkMode
                      ? "text-gray-400"
                      : "text-gray-600"
                  }`}
                  onClick={() => setActiveTab("documents")}
                >
                  Resources
                </button>
                <button
                  className={`px-4 py-2 font-medium ${
                    activeTab === "process"
                      ? darkMode
                        ? "text-blue-400 border-b-2 border-blue-400"
                        : "text-blue-600 border-b-2 border-blue-600"
                      : darkMode
                      ? "text-gray-400"
                      : "text-gray-600"
                  }`}
                  onClick={() => setActiveTab("process")}
                >
                  Our Process
                </button>
              </div>

              {activeTab === "overview" && (
                <div className="grid lg:grid-cols-2 gap-8">
                  <div>
                    <h3
                      className={`text-2xl font-bold mb-4 ${
                        darkMode ? "text-white" : "text-gray-900"
                      }`}
                    >
                      {services[activeService].title}
                    </h3>
                    <p
                      className={`mb-6 ${
                        darkMode ? "text-gray-300" : "text-gray-700"
                      }`}
                    >
                      {services[activeService].description}
                    </p>
                    <div className="space-y-4">
                      {services[activeService].features.map((feature, idx) => (
                        <div key={idx} className="flex items-start">
                          <div
                            className={`p-1 rounded-full mr-3 ${
                              darkMode ? "bg-gray-700" : "bg-gray-100"
                            }`}
                          >
                            <CheckCircle className="w-5 h-5 text-green-500" />
                          </div>
                          <div>
                            <h4
                              className={`font-semibold ${
                                darkMode ? "text-white" : "text-gray-900"
                              }`}
                            >
                              {feature}
                            </h4>
                            <p
                              className={`text-sm ${
                                darkMode ? "text-gray-400" : "text-gray-600"
                              }`}
                            >
                              Detailed description of how we implement{" "}
                              {feature.toLowerCase()} for your business needs.
                            </p>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                  <div
                    className={`p-6 rounded-xl ${
                      darkMode ? "bg-gray-700" : "bg-gray-100"
                    }`}
                  >
                    <h4
                      className={`text-lg font-semibold mb-4 ${
                        darkMode ? "text-white" : "text-gray-900"
                      }`}
                    >
                      Ideal For
                    </h4>
                    <ul
                      className={`space-y-3 ${
                        darkMode ? "text-gray-300" : "text-gray-700"
                      }`}
                    >
                      <li className="flex items-start">
                        <span className="inline-block w-2 h-2 rounded-full bg-blue-500 mt-2 mr-2"></span>
                        Businesses with{" "}
                        {activeService === 0
                          ? "growth ambitions"
                          : activeService === 1
                          ? "financial complexity"
                          : activeService === 2
                          ? "investment portfolios"
                          : activeService === 3
                          ? "manual processes"
                          : "operational challenges"}
                      </li>
                      <li className="flex items-start">
                        <span className="inline-block w-2 h-2 rounded-full bg-blue-500 mt-2 mr-2"></span>
                        Companies with{" "}
                        {activeService === 0
                          ? "5-50 employees"
                          : activeService === 1
                          ? "$100K-$5M revenue"
                          : activeService === 2
                          ? "$50K+ to invest"
                          : activeService === 3
                          ? "repetitive workflows"
                          : "teams of 10+ people"}
                      </li>
                      <li className="flex items-start">
                        <span className="inline-block w-2 h-2 rounded-full bg-blue-500 mt-2 mr-2"></span>
                        Founders who need{" "}
                        {activeService === 0
                          ? "strategic direction"
                          : activeService === 1
                          ? "financial clarity"
                          : activeService === 2
                          ? "investment expertise"
                          : activeService === 3
                          ? "process automation"
                          : "operational structure"}
                      </li>
                    </ul>
                    <div
                      className={`mt-6 p-4 rounded-lg ${
                        darkMode ? "bg-gray-600" : "bg-white"
                      }`}
                    >
                      <div className="flex items-center">
                        <Clock className="w-5 h-5 text-blue-500 mr-2" />
                        <span
                          className={`font-medium ${
                            darkMode ? "text-white" : "text-gray-900"
                          }`}
                        >
                          Typical Engagement:
                        </span>
                      </div>
                      <p
                        className={`mt-2 text-sm ${
                          darkMode ? "text-gray-300" : "text-gray-600"
                        }`}
                      >
                        {activeService === 0
                          ? "3-6 months for strategy development, ongoing advisory"
                          : activeService === 1
                          ? "6-12 months for financial restructuring, ongoing support"
                          : activeService === 2
                          ? "Ongoing portfolio management, 3-month education programs"
                          : activeService === 3
                          ? "2-4 months for implementation, ongoing optimization"
                          : "3-9 months for operational transformation"}
                      </p>
                    </div>
                  </div>
                </div>
              )}

              {activeTab === "documents" && (
                <div>
                  <h3
                    className={`text-2xl font-bold mb-6 ${
                      darkMode ? "text-white" : "text-gray-900"
                    }`}
                  >
                    Resources for {services[activeService].title}
                  </h3>
                  <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
                    {services[activeService].documents.map((doc, idx) => (
                      <motion.div
                        key={idx}
                        whileHover={{ scale: 1.03 }}
                        className={`p-6 rounded-xl border ${
                          darkMode
                            ? "bg-gray-700 border-gray-600"
                            : "bg-white border-gray-200"
                        }`}
                      >
                        <div
                          className={`w-12 h-12 rounded-lg flex items-center justify-center mb-4 ${
                            darkMode ? "bg-gray-600" : "bg-gray-100"
                          }`}
                        >
                          {doc.icon}
                        </div>
                        <h4
                          className={`font-semibold mb-2 ${
                            darkMode ? "text-white" : "text-gray-900"
                          }`}
                        >
                          {doc.name}
                        </h4>
                        <p
                          className={`text-sm ${
                            darkMode ? "text-gray-400" : "text-gray-600"
                          }`}
                        >
                          Free downloadable template to help you get started
                        </p>
                        <button
                          className={`mt-4 text-sm font-medium ${
                            darkMode
                              ? "text-blue-400 hover:text-blue-300"
                              : "text-blue-600 hover:text-blue-800"
                          }`}
                        >
                          Download Now
                        </button>
                      </motion.div>
                    ))}
                  </div>
                </div>
              )}

              {activeTab === "process" && (
                <div>
                  <h3
                    className={`text-2xl font-bold mb-6 ${
                      darkMode ? "text-white" : "text-gray-900"
                    }`}
                  >
                    Our {services[activeService].title} Process
                  </h3>
                  <div className="space-y-8">
                    <div className="flex items-start">
                      <div
                        className={`w-10 h-10 rounded-full flex items-center justify-center mr-4 flex-shrink-0 ${
                          darkMode
                            ? "bg-blue-900 text-blue-300"
                            : "bg-blue-100 text-blue-700"
                        }`}
                      >
                        1
                      </div>
                      <div>
                        <h4
                          className={`text-lg font-semibold mb-2 ${
                            darkMode ? "text-white" : "text-gray-900"
                          }`}
                        >
                          Discovery & Assessment
                        </h4>
                        <p
                          className={`${
                            darkMode ? "text-gray-400" : "text-gray-600"
                          }`}
                        >
                          We begin with a comprehensive analysis of your current
                          situation, challenges, and goals through interviews,
                          data review, and benchmarking.
                        </p>
                      </div>
                    </div>
                    <div className="flex items-start">
                      <div
                        className={`w-10 h-10 rounded-full flex items-center justify-center mr-4 flex-shrink-0 ${
                          darkMode
                            ? "bg-blue-900 text-blue-300"
                            : "bg-blue-100 text-blue-700"
                        }`}
                      >
                        2
                      </div>
                      <div>
                        <h4
                          className={`text-lg font-semibold mb-2 ${
                            darkMode ? "text-white" : "text-gray-900"
                          }`}
                        >
                          Solution Design
                        </h4>
                        <p
                          className={`${
                            darkMode ? "text-gray-400" : "text-gray-600"
                          }`}
                        >
                          Our team develops customized recommendations and an
                          implementation roadmap tailored to your specific needs
                          and constraints.
                        </p>
                      </div>
                    </div>
                    <div className="flex items-start">
                      <div
                        className={`w-10 h-10 rounded-full flex items-center justify-center mr-4 flex-shrink-0 ${
                          darkMode
                            ? "bg-blue-900 text-blue-300"
                            : "bg-blue-100 text-blue-700"
                        }`}
                      >
                        3
                      </div>
                      <div>
                        <h4
                          className={`text-lg font-semibold mb-2 ${
                            darkMode ? "text-white" : "text-gray-900"
                          }`}
                        >
                          Implementation
                        </h4>
                        <p
                          className={`${
                            darkMode ? "text-gray-400" : "text-gray-600"
                          }`}
                        >
                          We work alongside your team to execute the plan,
                          providing hands-on support, training, and adjustments
                          as needed.
                        </p>
                      </div>
                    </div>
                    <div className="flex items-start">
                      <div
                        className={`w-10 h-10 rounded-full flex items-center justify-center mr-4 flex-shrink-0 ${
                          darkMode
                            ? "bg-blue-900 text-blue-300"
                            : "bg-blue-100 text-blue-700"
                        }`}
                      >
                        4
                      </div>
                      <div>
                        <h4
                          className={`text-lg font-semibold mb-2 ${
                            darkMode ? "text-white" : "text-gray-900"
                          }`}
                        >
                          Optimization & Scaling
                        </h4>
                        <p
                          className={`${
                            darkMode ? "text-gray-400" : "text-gray-600"
                          }`}
                        >
                          After initial implementation, we refine the solutions
                          and help scale them across your organization for
                          maximum impact.
                        </p>
                      </div>
                    </div>
                  </div>
                </div>
              )}
            </motion.div>

            {/* Service Distribution Chart */}
            <motion.div
              variants={fadeInUp}
              className={`p-8 rounded-2xl ${
                darkMode ? "bg-gray-800" : "bg-white"
              } border ${darkMode ? "border-gray-700" : "border-gray-200"}`}
            >
              <h3
                className={`text-2xl font-bold mb-6 text-center ${
                  darkMode ? "text-white" : "text-gray-900"
                }`}
              >
                Service Portfolio Distribution
              </h3>
              <div className="grid lg:grid-cols-2 gap-8 items-center">
                <ResponsiveContainer width="100%" height={400}>
                  <RechartsPieChart>
                    <Pie
                      data={serviceDistribution}
                      cx="50%"
                      cy="50%"
                      labelLine={false}
                      outerRadius={120}
                      fill="#8884d8"
                      dataKey="value"
                      animationBegin={0}
                      animationDuration={1500}
                      animationEasing="ease-out"
                    >
                      {serviceDistribution.map((entry, index) => (
                        <Cell key={`cell-${index}`} fill={entry.color} />
                      ))}
                    </Pie>
                    <Tooltip
                      contentStyle={{
                        backgroundColor: darkMode ? "#1F2937" : "#FFFFFF",
                        border: `1px solid ${darkMode ? "#374151" : "#E5E7EB"}`,
                        borderRadius: "8px",
                        color: darkMode ? "#F3F4F6" : "#111827",
                      }}
                      formatter={(value, name, props) => [`${value}%`, name]}
                    />
                    <Legend
                      layout="horizontal"
                      verticalAlign="bottom"
                      align="center"
                      wrapperStyle={{
                        paddingTop: "20px",
                        color: darkMode ? "#F3F4F6" : "#111827",
                      }}
                    />
                  </RechartsPieChart>
                </ResponsiveContainer>

                <div className="space-y-4">
                  {serviceDistribution.map((item, index) => (
                    <div
                      key={index}
                      className="flex items-center justify-between"
                    >
                      <div className="flex items-center">
                        <div
                          className="w-4 h-4 rounded-full mr-3"
                          style={{ backgroundColor: item.color }}
                        />
                        <span
                          className={`${
                            darkMode ? "text-gray-300" : "text-gray-700"
                          }`}
                        >
                          {item.name}
                        </span>
                      </div>
                      <div className="flex items-center">
                        <span
                          className={`font-semibold mr-2 ${
                            darkMode ? "text-white" : "text-gray-900"
                          }`}
                        >
                          {item.value}%
                        </span>
                        <div className="w-20 h-2 rounded-full bg-gray-200">
                          <div
                            className="h-2 rounded-full"
                            style={{
                              width: `${item.value}%`,
                              backgroundColor: item.color,
                            }}
                          />
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* Resources Section */}
      <section
        id="resources"
        className={`py-20 ${darkMode ? "bg-gray-800" : "bg-white"}`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial="hidden"
            animate="visible"
            variants={staggerContainer}
          >
            <motion.div variants={fadeInUp} className="text-center mb-16">
              <h2
                className={`text-4xl lg:text-5xl font-bold mb-4 ${
                  darkMode ? "text-white" : "text-gray-900"
                }`}
              >
                Free Business Resources
              </h2>
              <p
                className={`text-xl ${
                  darkMode ? "text-gray-400" : "text-gray-600"
                }`}
              >
                Download our free templates, guides, and tools to help grow your
                business
              </p>
            </motion.div>

            <motion.div
              variants={fadeInUp}
              className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 mb-16"
            >
              {resources.map((resource, index) => (
                <motion.div
                  key={index}
                  whileHover={{ y: -5 }}
                  className={`p-6 rounded-xl border ${
                    darkMode
                      ? "bg-gray-700 border-gray-600"
                      : "bg-white border-gray-200"
                  } transition-all duration-300`}
                >
                  <div
                    className={`w-12 h-12 rounded-lg flex items-center justify-center mb-4 ${
                      darkMode ? "bg-gray-600" : "bg-gray-100"
                    }`}
                  >
                    {resource.icon}
                  </div>
                  <h3
                    className={`text-lg font-semibold mb-2 ${
                      darkMode ? "text-white" : "text-gray-900"
                    }`}
                  >
                    {resource.title}
                  </h3>
                  <p
                    className={`text-sm mb-4 ${
                      darkMode ? "text-gray-400" : "text-gray-600"
                    }`}
                  >
                    {resource.description}
                  </p>
                  <div className="flex justify-between items-center">
                    <span
                      className={`text-xs px-2 py-1 rounded ${
                        darkMode
                          ? "bg-gray-600 text-gray-300"
                          : "bg-gray-100 text-gray-600"
                      }`}
                    >
                      {resource.category}
                    </span>
                    <button
                      className={`text-sm font-medium ${
                        darkMode
                          ? "text-blue-400 hover:text-blue-300"
                          : "text-blue-600 hover:text-blue-800"
                      }`}
                    >
                      Download
                    </button>
                  </div>
                </motion.div>
              ))}
            </motion.div>

            <motion.div variants={fadeInUp} className="text-center">
              <button
                className={`px-6 py-3 rounded-lg border ${
                  darkMode
                    ? "border-gray-600 text-white hover:bg-gray-700"
                    : "border-gray-300 text-gray-700 hover:bg-gray-50"
                } transition-colors`}
              >
                View All Resources
              </button>
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* About/Performance Section */}
      <section
        id="about"
        className={`py-20 ${darkMode ? "bg-gray-900" : "bg-gray-50"}`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial="hidden"
            animate="visible"
            variants={staggerContainer}
            className="grid lg:grid-cols-2 gap-12 items-center"
          >
            {/* Left Column - Why Choose SkillNNiti */}
            <motion.div variants={fadeInUp}>
              <h2
                className={`text-4xl lg:text-5xl font-bold mb-6 ${
                  darkMode ? "text-white" : "text-gray-900"
                }`}
              >
                Why Choose SkillNNiti?
              </h2>

              <div className="space-y-6">
                <div className="flex items-start">
                  <div className="w-12 h-12 bg-gradient-to-r from-blue-600 to-purple-600 rounded-lg flex items-center justify-center mr-4 flex-shrink-0">
                    <Target className="w-6 h-6 text-white" />
                  </div>
                  <div>
                    <h3
                      className={`text-xl font-bold mb-2 ${
                        darkMode ? "text-white" : "text-gray-900"
                      }`}
                    >
                      Multi-disciplinary Expertise
                    </h3>
                    <p
                      className={`${
                        darkMode ? "text-gray-400" : "text-gray-600"
                      }`}
                    >
                      Comprehensive solutions spanning strategy, finance,
                      technology, and operations under one roof.
                    </p>
                  </div>
                </div>

                <div className="flex items-start">
                  <div className="w-12 h-12 bg-gradient-to-r from-green-600 to-teal-600 rounded-lg flex items-center justify-center mr-4 flex-shrink-0">
                    <Briefcase className="w-6 h-6 text-white" />
                  </div>
                  <div>
                    <h3
                      className={`text-xl font-bold mb-2 ${
                        darkMode ? "text-white" : "text-gray-900"
                      }`}
                    >
                      Founder-first Approach
                    </h3>
                    <p
                      className={`${
                        darkMode ? "text-gray-400" : "text-gray-600"
                      }`}
                    >
                      Built by entrepreneurs, for entrepreneurs. We understand
                      the unique challenges of scaling businesses.
                    </p>
                  </div>
                </div>

                <div className="flex items-start">
                  <div className="w-12 h-12 bg-gradient-to-r from-purple-600 to-pink-600 rounded-lg flex items-center justify-center mr-4 flex-shrink-0">
                    <Globe className="w-6 h-6 text-white" />
                  </div>
                  <div>
                    <h3
                      className={`text-xl font-bold mb-2 ${
                        darkMode ? "text-white" : "text-gray-900"
                      }`}
                    >
                      System + Strategy Alignment
                    </h3>
                    <p
                      className={`${
                        darkMode ? "text-gray-400" : "text-gray-600"
                      }`}
                    >
                      We don't just strategize - we implement systems that
                      ensure sustainable execution and growth.
                    </p>
                  </div>
                </div>

                <div className="flex items-start">
                  <div className="w-12 h-12 bg-gradient-to-r from-yellow-600 to-orange-600 rounded-lg flex items-center justify-center mr-4 flex-shrink-0">
                    <Award className="w-6 h-6 text-white" />
                  </div>
                  <div>
                    <h3
                      className={`text-xl font-bold mb-2 ${
                        darkMode ? "text-white" : "text-gray-900"
                      }`}
                    >
                      Proven Methodologies
                    </h3>
                    <p
                      className={`${
                        darkMode ? "text-gray-400" : "text-gray-600"
                      }`}
                    >
                      Our frameworks have been refined through hundreds of
                      successful engagements across industries.
                    </p>
                  </div>
                </div>
              </div>
            </motion.div>

            {/* Right Column - Performance Metrics and Team */}
            <motion.div variants={fadeInUp} className="space-y-8">
              {/* Performance Metrics Chart */}
              <div
                className={`p-6 rounded-2xl ${
                  darkMode ? "bg-gray-800" : "bg-white"
                }`}
              >
                <h3
                  className={`text-2xl font-bold mb-6 ${
                    darkMode ? "text-white" : "text-gray-900"
                  }`}
                >
                  Performance Metrics
                </h3>
                <div className="h-[300px]">
                  <ResponsiveContainer width="100%" height="100%">
                    <BarChart
                      data={performanceData}
                      layout="vertical"
                      margin={{
                        top: 20,
                        right: 30,
                        left: 40,
                        bottom: 5,
                      }}
                    >
                      <CartesianGrid
                        strokeDasharray="3 3"
                        stroke={darkMode ? "#374151" : "#E5E7EB"}
                        horizontal={false}
                      />
                      <XAxis
                        type="number"
                        domain={[0, 100]}
                        stroke={darkMode ? "#9CA3AF" : "#6B7280"}
                        tick={{ fill: darkMode ? "#9CA3AF" : "#6B7280" }}
                        tickFormatter={(value) => `${value}%`}
                      />
                      <YAxis
                        dataKey="category"
                        type="category"
                        stroke={darkMode ? "#9CA3AF" : "#6B7280"}
                        tick={{ fill: darkMode ? "#9CA3AF" : "#6B7280" }}
                        width={100}
                      />
                      <Tooltip
                        contentStyle={{
                          backgroundColor: darkMode ? "#1F2937" : "#FFFFFF",
                          border: `1px solid ${
                            darkMode ? "#374151" : "#E5E7EB"
                          }`,
                          borderRadius: "8px",
                          color: darkMode ? "#F3F4F6" : "#111827",
                        }}
                        formatter={(value) => [`${value}%`, "Score"]}
                        labelFormatter={(label) => `${label}`}
                      />
                      <Bar
                        dataKey="score"
                        name="Performance Score"
                        animationDuration={1500}
                      >
                        {performanceData.map((entry, index) => (
                          <Cell
                            key={`cell-${index}`}
                            fill={
                              ["#3B82F6", "#10B981", "#F59E0B", "#8B5CF6"][
                                index % 4
                              ]
                            }
                          />
                        ))}
                      </Bar>
                    </BarChart>
                  </ResponsiveContainer>
                </div>
              </div>

              {/* Team Section */}
              <div
                className={`p-6 rounded-2xl ${
                  darkMode ? "bg-gray-800" : "bg-white"
                }`}
              >
                <h3
                  className={`text-2xl font-bold mb-6 ${
                    darkMode ? "text-white" : "text-gray-900"
                  }`}
                >
                  Our Team
                </h3>
                <div className="grid grid-cols-2 gap-4">
                  {teamMembers.map((member, index) => (
                    <motion.div
                      key={index}
                      whileHover={{ scale: 1.03 }}
                      className={`p-4 rounded-lg ${
                        darkMode ? "bg-gray-700" : "bg-gray-50"
                      }`}
                    >
                      <div className="flex items-center mb-3">
                        <img
                          src={member.avatar}
                          alt={member.name}
                          className="w-10 h-10 rounded-full mr-3"
                        />
                        <div>
                          <h4
                            className={`font-semibold ${
                              darkMode ? "text-white" : "text-gray-900"
                            }`}
                          >
                            {member.name}
                          </h4>
                          <p
                            className={`text-xs ${
                              darkMode ? "text-gray-400" : "text-gray-600"
                            }`}
                          >
                            {member.role}
                          </p>
                        </div>
                      </div>
                      <p
                        className={`text-sm ${
                          darkMode ? "text-gray-300" : "text-gray-700"
                        }`}
                      >
                        {member.bio}
                      </p>
                    </motion.div>
                  ))}
                </div>
              </div>
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* Testimonials Section */}
      <section
        id="testimonials"
        className={`py-20 ${darkMode ? "bg-gray-800" : "bg-white"}`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial="hidden"
            animate="visible"
            variants={staggerContainer}
          >
            <motion.div variants={fadeInUp} className="text-center mb-16">
              <h2
                className={`text-4xl lg:text-5xl font-bold mb-4 ${
                  darkMode ? "text-white" : "text-gray-900"
                }`}
              >
                Client Success Stories
              </h2>
              <p
                className={`text-xl ${
                  darkMode ? "text-gray-400" : "text-gray-600"
                }`}
              >
                Hear from founders who've transformed their businesses with
                SkillNNiti
              </p>
            </motion.div>

            <motion.div variants={fadeInUp} className="relative h-96 mb-8">
              {testimonials.map((testimonial, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0 }}
                  animate={{
                    opacity: activeTestimonial === index ? 1 : 0,
                    scale: activeTestimonial === index ? 1 : 0.9,
                  }}
                  transition={{ duration: 0.5 }}
                  className={`absolute inset-0 p-8 rounded-2xl flex flex-col justify-center ${
                    darkMode
                      ? "bg-gray-700 border border-gray-600"
                      : "bg-white border border-gray-200"
                  }`}
                  style={{ boxShadow: "0 10px 25px -5px rgba(0,0,0,0.1)" }}
                >
                  <div className="flex items-center mb-4">
                    {[...Array(testimonial.rating)].map((_, i) => (
                      <Star
                        key={i}
                        className="w-5 h-5 text-yellow-400 fill-current"
                      />
                    ))}
                  </div>
                  <p
                    className={`mb-6 text-lg italic ${
                      darkMode ? "text-gray-300" : "text-gray-700"
                    }`}
                  >
                    "{testimonial.text}"
                  </p>
                  <div className="flex items-center">
                    <img
                      src={testimonial.avatar}
                      alt={testimonial.name}
                      className="w-12 h-12 rounded-full mr-4"
                    />
                    <div>
                      <div
                        className={`font-bold ${
                          darkMode ? "text-white" : "text-gray-900"
                        }`}
                      >
                        {testimonial.name}
                      </div>
                      <div
                        className={`text-sm ${
                          darkMode ? "text-gray-400" : "text-gray-600"
                        }`}
                      >
                        {testimonial.company}
                      </div>
                    </div>
                  </div>
                </motion.div>
              ))}
            </motion.div>

            <motion.div
              variants={fadeInUp}
              className="flex justify-center space-x-2"
            >
              {testimonials.map((_, index) => (
                <button
                  key={index}
                  onClick={() => setActiveTestimonial(index)}
                  className={`w-3 h-3 rounded-full transition-colors ${
                    activeTestimonial === index
                      ? "bg-blue-600 w-6"
                      : darkMode
                      ? "bg-gray-600"
                      : "bg-gray-300"
                  }`}
                />
              ))}
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* FAQ Section */}
      <section
        id="faq"
        className={`py-20 ${darkMode ? "bg-gray-900" : "bg-gray-50"}`}
      >
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial="hidden"
            animate="visible"
            variants={staggerContainer}
          >
            <motion.div variants={fadeInUp} className="text-center mb-16">
              <h2
                className={`text-4xl lg:text-5xl font-bold mb-4 ${
                  darkMode ? "text-white" : "text-gray-900"
                }`}
              >
                Frequently Asked Questions
              </h2>
              <p
                className={`text-xl ${
                  darkMode ? "text-gray-400" : "text-gray-600"
                }`}
              >
                Everything you need to know about working with SkillNNiti
              </p>
            </motion.div>

            <motion.div variants={fadeInUp} className="space-y-4">
              {faqs.map((faq, index) => (
                <div
                  key={index}
                  className={`rounded-xl overflow-hidden transition-all duration-300 ${
                    darkMode ? "bg-gray-800" : "bg-white"
                  }`}
                >
                  <button
                    onClick={() => toggleFAQ(index)}
                    className={`w-full flex items-center justify-between p-6 text-left ${
                      darkMode ? "hover:bg-gray-750" : "hover:bg-gray-50"
                    }`}
                  >
                    <div className="flex items-center">
                      <div
                        className={`w-10 h-10 rounded-lg flex items-center justify-center mr-4 ${
                          darkMode ? "bg-gray-700" : "bg-gray-100"
                        }`}
                      >
                        {faq.icon}
                      </div>
                      <h3
                        className={`text-lg font-medium ${
                          darkMode ? "text-white" : "text-gray-900"
                        }`}
                      >
                        {faq.question}
                      </h3>
                    </div>
                    <ChevronRight
                      className={`w-5 h-5 transition-transform ${
                        activeFAQ === index ? "rotate-90" : ""
                      } ${darkMode ? "text-gray-400" : "text-gray-600"}`}
                    />
                  </button>
                  <AnimatePresence>
                    {activeFAQ === index && (
                      <motion.div
                        initial={{ opacity: 0, height: 0 }}
                        animate={{ opacity: 1, height: "auto" }}
                        exit={{ opacity: 0, height: 0 }}
                        transition={{ duration: 0.3 }}
                      >
                        <div
                          className={`px-6 pb-6 ${
                            darkMode ? "text-gray-300" : "text-gray-600"
                          }`}
                        >
                          {faq.answer}
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              ))}
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* Contact Section */}
      <section
        id="contact"
        className={`py-20 ${darkMode ? "bg-gray-800" : "bg-white"}`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial="hidden"
            animate="visible"
            variants={staggerContainer}
            className="grid lg:grid-cols-2 gap-12 items-center"
          >
            <motion.div variants={fadeInUp}>
              <h2
                className={`text-4xl lg:text-5xl font-bold mb-6 ${
                  darkMode ? "text-white" : "text-gray-900"
                }`}
              >
                Let's Transform Your Business
              </h2>
              <p
                className={`text-xl ${
                  darkMode ? "text-gray-400" : "text-gray-600"
                } mb-8`}
              >
                Ready to take your business to the next level? Let's discuss
                your growth strategy.
              </p>

              <div className="space-y-6">
                <div className="flex items-start">
                  <div
                    className={`w-12 h-12 rounded-lg flex items-center justify-center mr-4 flex-shrink-0 ${
                      darkMode ? "bg-gray-700" : "bg-gray-100"
                    }`}
                  >
                    <Mail className="w-5 h-5 text-blue-500" />
                  </div>
                  <div>
                    <h3
                      className={`text-lg font-semibold mb-1 ${
                        darkMode ? "text-white" : "text-gray-900"
                      }`}
                    >
                      Email Us
                    </h3>
                    <p
                      className={`${
                        darkMode ? "text-gray-400" : "text-gray-600"
                      }`}
                    >
                      contact@skillnniti.com
                    </p>
                  </div>
                </div>

                <div className="flex items-start">
                  <div
                    className={`w-12 h-12 rounded-lg flex items-center justify-center mr-4 flex-shrink-0 ${
                      darkMode ? "bg-gray-700" : "bg-gray-100"
                    }`}
                  >
                    <Phone className="w-5 h-5 text-green-500" />
                  </div>
                  <div>
                    <h3
                      className={`text-lg font-semibold mb-1 ${
                        darkMode ? "text-white" : "text-gray-900"
                      }`}
                    >
                      Call Us
                    </h3>
                    <p
                      className={`${
                        darkMode ? "text-gray-400" : "text-gray-600"
                      }`}
                    >
                      +91-XXXX-XXXXXX (24/7 Support)
                    </p>
                  </div>
                </div>

                <div className="flex items-start">
                  <div
                    className={`w-12 h-12 rounded-lg flex items-center justify-center mr-4 flex-shrink-0 ${
                      darkMode ? "bg-gray-700" : "bg-gray-100"
                    }`}
                  >
                    <MessageCircle className="w-5 h-5 text-purple-500" />
                  </div>
                  <div>
                    <h3
                      className={`text-lg font-semibold mb-1 ${
                        darkMode ? "text-white" : "text-gray-900"
                      }`}
                    >
                      WhatsApp
                    </h3>
                    <p
                      className={`${
                        darkMode ? "text-gray-400" : "text-gray-600"
                      }`}
                    >
                      Chat with our business advisors
                    </p>
                  </div>
                </div>

                <div className="flex items-start">
                  <div
                    className={`w-12 h-12 rounded-lg flex items-center justify-center mr-4 flex-shrink-0 ${
                      darkMode ? "bg-gray-700" : "bg-gray-100"
                    }`}
                  >
                    <Calendar className="w-5 h-5 text-yellow-500" />
                  </div>
                  <div>
                    <h3
                      className={`text-lg font-semibold mb-1 ${
                        darkMode ? "text-white" : "text-gray-900"
                      }`}
                    >
                      Office Hours
                    </h3>
                    <p
                      className={`${
                        darkMode ? "text-gray-400" : "text-gray-600"
                      }`}
                    >
                      Mon-Fri: 9AM-6PM | Sat: 10AM-4PM
                    </p>
                  </div>
                </div>
              </div>
            </motion.div>

            <motion.div
              variants={fadeInUp}
              className={`p-8 rounded-2xl ${
                darkMode ? "bg-gray-700" : "bg-gray-50"
              }`}
            >
              <h3
                className={`text-2xl font-bold mb-6 ${
                  darkMode ? "text-white" : "text-gray-900"
                }`}
              >
                Send Us a Message
              </h3>

              {/* Form submission status messages */}
              {submissionState.isSubmitting && (
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  className={`p-4 rounded-lg mb-4 ${
                    darkMode ? "bg-blue-900/30" : "bg-blue-50"
                  } text-center`}
                >
                  <div className="flex items-center justify-center space-x-2">
                    <svg
                      className="animate-spin h-5 w-5 text-blue-500"
                      xmlns="http://www.w3.org/2000/svg"
                      fill="none"
                      viewBox="0 0 24 24"
                    >
                      <circle
                        className="opacity-25"
                        cx="12"
                        cy="12"
                        r="10"
                        stroke="currentColor"
                        strokeWidth="4"
                      ></circle>
                      <path
                        className="opacity-75"
                        fill="currentColor"
                        d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"
                      ></path>
                    </svg>
                    <span
                      className={darkMode ? "text-blue-300" : "text-blue-700"}
                    >
                      {submissionState.message}
                    </span>
                  </div>
                </motion.div>
              )}

              {submissionState.isSuccess && (
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  className={`p-4 rounded-lg mb-4 ${
                    darkMode ? "bg-green-900/30" : "bg-green-50"
                  } text-center`}
                >
                  <div className="flex items-center justify-center space-x-2">
                    <CheckCircle className="h-5 w-5 text-green-500" />
                    <span
                      className={darkMode ? "text-green-300" : "text-green-700"}
                    >
                      {submissionState.message}
                    </span>
                  </div>
                </motion.div>
              )}

              {submissionState.isError && (
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  className={`p-4 rounded-lg mb-4 ${
                    darkMode ? "bg-red-900/30" : "bg-red-50"
                  } text-center`}
                >
                  <div className="flex items-center justify-center space-x-2">
                    <XCircle className="h-5 w-5 text-red-500" />
                    <span
                      className={darkMode ? "text-red-300" : "text-red-700"}
                    >
                      {submissionState.message}
                    </span>
                  </div>
                </motion.div>
              )}

              <form ref={formRef} onSubmit={handleSubmit} className="space-y-4">
                <div>
                  <label
                    htmlFor="name"
                    className={`block text-sm font-medium mb-1 ${
                      darkMode ? "text-gray-300" : "text-gray-700"
                    }`}
                  >
                    Full Name
                  </label>
                  <input
                    type="text"
                    id="name"
                    name="name"
                    value={formData.name}
                    onChange={handleInputChange}
                    required
                    className={`w-full px-4 py-3 rounded-lg border focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-colors ${
                      darkMode
                        ? "bg-gray-600 border-gray-500 text-white"
                        : "bg-white border-gray-300 text-gray-900"
                    }`}
                    placeholder="Your name"
                  />
                </div>

                <div>
                  <label
                    htmlFor="email"
                    className={`block text-sm font-medium mb-1 ${
                      darkMode ? "text-gray-300" : "text-gray-700"
                    }`}
                  >
                    Email Address
                  </label>
                  <input
                    type="email"
                    id="email"
                    name="email"
                    value={formData.email}
                    onChange={handleInputChange}
                    required
                    className={`w-full px-4 py-3 rounded-lg border focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-colors ${
                      darkMode
                        ? "bg-gray-600 border-gray-500 text-white"
                        : "bg-white border-gray-300 text-gray-900"
                    }`}
                    placeholder="your@email.com"
                  />
                </div>

                <div>
                  <label
                    htmlFor="phone"
                    className={`block text-sm font-medium mb-1 ${
                      darkMode ? "text-gray-300" : "text-gray-700"
                    }`}
                  >
                    Phone Number
                  </label>
                  <input
                    type="tel"
                    id="phone"
                    name="phone"
                    value={formData.phone}
                    onChange={handleInputChange}
                    className={`w-full px-4 py-3 rounded-lg border focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-colors ${
                      darkMode
                        ? "bg-gray-600 border-gray-500 text-white"
                        : "bg-white border-gray-300 text-gray-900"
                    }`}
                    placeholder="+91 XXXXXXXXXX"
                  />
                </div>

                <div>
                  <label
                    htmlFor="message"
                    className={`block text-sm font-medium mb-1 ${
                      darkMode ? "text-gray-300" : "text-gray-700"
                    }`}
                  >
                    Your Message
                  </label>
                  <textarea
                    id="message"
                    name="message"
                    value={formData.message}
                    onChange={handleInputChange}
                    required
                    rows={4}
                    className={`w-full px-4 py-3 rounded-lg border focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-colors ${
                      darkMode
                        ? "bg-gray-600 border-gray-500 text-white"
                        : "bg-white border-gray-300 text-gray-900"
                    }`}
                    placeholder="How can we help you?"
                  />
                </div>

                <div className="pt-2">
                  <motion.button
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                    type="submit"
                    disabled={submissionState.isSubmitting}
                    className="w-full bg-gradient-to-r from-blue-600 to-purple-600 text-white px-6 py-4 rounded-lg hover:from-blue-700 hover:to-purple-700 transition-colors font-medium disabled:opacity-70 disabled:cursor-not-allowed"
                  >
                    {submissionState.isSubmitting ? (
                      <span className="flex items-center justify-center">
                        <svg
                          className="animate-spin -ml-1 mr-3 h-5 w-5 text-white"
                          xmlns="http://www.w3.org/2000/svg"
                          fill="none"
                          viewBox="0 0 24 24"
                        >
                          <circle
                            className="opacity-25"
                            cx="12"
                            cy="12"
                            r="10"
                            stroke="currentColor"
                            strokeWidth="4"
                          ></circle>
                          <path
                            className="opacity-75"
                            fill="currentColor"
                            d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"
                          ></path>
                        </svg>
                        Processing...
                      </span>
                    ) : (
                      "Send Message"
                    )}
                  </motion.button>
                </div>
              </form>
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* Footer */}
      <footer className={`py-12 ${darkMode ? "bg-gray-900" : "bg-gray-100"}`}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial="hidden"
            animate="visible"
            variants={staggerContainer}
            className="grid md:grid-cols-4 gap-8 mb-8"
          >
            <motion.div variants={fadeInUp}>
              <div className="flex items-center space-x-2 mb-4">
                <div className="w-8 h-8 bg-gradient-to-r from-blue-600 to-purple-600 rounded-lg flex items-center justify-center">
                  <span className="text-white font-bold text-sm">SN</span>
                </div>
                <span
                  className={`text-xl font-bold ${
                    darkMode ? "text-white" : "text-gray-900"
                  }`}
                >
                  SkillNNiti
                </span>
              </div>
              <p
                className={`text-sm ${
                  darkMode ? "text-gray-400" : "text-gray-600"
                } mb-4`}
              >
                Empowering businesses with strategic, financial, and operational
                excellence.
              </p>
              <div className="flex space-x-4">
                <a
                  href="#"
                  className={`p-2 rounded-full ${
                    darkMode
                      ? "bg-gray-800 text-gray-300 hover:text-white"
                      : "bg-white text-gray-600 hover:text-gray-900"
                  }`}
                >
                  <svg
                    className="w-5 h-5"
                    fill="currentColor"
                    viewBox="0 0 24 24"
                    aria-hidden="true"
                  >
                    <path
                      fillRule="evenodd"
                      d="M22 12c0-5.523-4.477-10-10-10S2 6.477 2 12c0 4.991 3.657 9.128 8.438 9.878v-6.987h-2.54V12h2.54V9.797c0-2.506 1.492-3.89 3.777-3.89 1.094 0 2.238.195 2.238.195v2.46h-1.26c-1.243 0-1.63.771-1.63 1.562V12h2.773l-.443 2.89h-2.33v6.988C18.343 21.128 22 16.991 22 12z"
                      clipRule="evenodd"
                    />
                  </svg>
                </a>
                <a
                  href="#"
                  className={`p-2 rounded-full ${
                    darkMode
                      ? "bg-gray-800 text-gray-300 hover:text-white"
                      : "bg-white text-gray-600 hover:text-gray-900"
                  }`}
                >
                  <svg
                    className="w-5 h-5"
                    fill="currentColor"
                    viewBox="0 0 24 24"
                    aria-hidden="true"
                  >
                    <path d="M8.29 20.251c7.547 0 11.675-6.253 11.675-11.675 0-.178 0-.355-.012-.53A8.348 8.348 0 0022 5.92a8.19 8.19 0 01-2.357.646 4.118 4.118 0 001.804-2.27 8.224 8.224 0 01-2.605.996 4.107 4.107 0 00-6.993 3.743 11.65 11.65 0 01-8.457-4.287 4.106 4.106 0 001.27 5.477A4.072 4.072 0 012.8 9.713v.052a4.105 4.105 0 003.292 4.022 4.095 4.095 0 01-1.853.07 4.108 4.108 0 003.834 2.85A8.233 8.233 0 012 18.407a11.616 11.616 0 006.29 1.84" />
                  </svg>
                </a>
                <a
                  href="#"
                  className={`p-2 rounded-full ${
                    darkMode
                      ? "bg-gray-800 text-gray-300 hover:text-white"
                      : "bg-white text-gray-600 hover:text-gray-900"
                  }`}
                >
                  <svg
                    className="w-5 h-5"
                    fill="currentColor"
                    viewBox="0 0 24 24"
                    aria-hidden="true"
                  >
                    <path
                      fillRule="evenodd"
                      d="M12.315 2c2.43 0 2.784.013 3.808.06 1.064.049 1.791.218 2.427.465a4.902 4.902 0 011.772 1.153 4.902 4.902 0 011.153 1.772c.247.636.416 1.363.465 2.427.048 1.067.06 1.407.06 4.123v.08c0 2.643-.012 2.987-.06 4.043-.049 1.064-.218 1.791-.465 2.427a4.902 4.902 0 01-1.153 1.772 4.902 4.902 0 01-1.772 1.153c-.636.247-1.363.416-2.427.465-1.067.048-1.407.06-4.123.06h-.08c-2.597 0-2.917-.01-3.96-.058.976-.045 1.505-.207 1.858-.344.466-.182.8-.398 1.15-.748.35-.35.566-.683.748-1.15.137-.353.3-.882.344-1.857.048-1.055.058-1.37.058-4.041v-.08c0-2.597-.01-2.917-.058-3.96-.045-.976-.207-1.505-.344-1.858a3.097 3.097 0 00-.748-1.15 3.098 3.098 0 00-1.15-.748c-.353-.137-.882-.3-1.857-.344-1.023-.047-1.351-.058-3.807-.058zM12 6.865a5.135 5.135 0 110 10.27 5.135 5.135 0 010-10.27zm0 1.802a3.333 3.333 0 100 6.666 3.333 3.333 0 000-6.666zm5.338-3.205a1.2 1.2 0 110 2.4 1.2 1.2 0 010-2.4z"
                      clipRule="evenodd"
                    />
                  </svg>
                </a>
                <a
                  href="#"
                  className={`p-2 rounded-full ${
                    darkMode
                      ? "bg-gray-800 text-gray-300 hover:text-white"
                      : "bg-white text-gray-600 hover:text-gray-900"
                  }`}
                >
                  <svg
                    className="w-5 h-5"
                    fill="currentColor"
                    viewBox="0 0 24 24"
                    aria-hidden="true"
                  >
                    <path d="M19 0h-14c-2.761 0-5 2.239-5 5v14c0 2.761 2.239 5 5 5h14c2.762 0 5-2.239 5-5v-14c0-2.761-2.238-5-5-5zm-11 19h-3v-11h3v11zm-1.5-12.268c-.966 0-1.75-.79-1.75-1.764s.784-1.764 1.75-1.764 1.75.79 1.75 1.764-.783 1.764-1.75 1.764zm13.5 12.268h-3v-5.604c0-3.368-4-3.113-4 0v5.604h-3v-11h3v1.765c1.396-2.586 7-2.777 7 2.476v6.759z" />
                  </svg>
                </a>
              </div>
            </motion.div>

            <motion.div variants={fadeInUp}>
              <h3
                className={`text-sm font-semibold uppercase tracking-wider mb-4 ${
                  darkMode ? "text-gray-300" : "text-gray-900"
                }`}
              >
                Services
              </h3>
              <ul className="space-y-2">
                <li>
                  <a
                    href="#services"
                    className={`text-sm hover:text-blue-600 transition-colors ${
                      darkMode ? "text-gray-400" : "text-gray-600"
                    }`}
                  >
                    Advisory
                  </a>
                </li>
                <li>
                  <a
                    href="#services"
                    className={`text-sm hover:text-blue-600 transition-colors ${
                      darkMode ? "text-gray-400" : "text-gray-600"
                    }`}
                  >
                    Finance & CFO
                  </a>
                </li>
                <li>
                  <a
                    href="#services"
                    className={`text-sm hover:text-blue-600 transition-colors ${
                      darkMode ? "text-gray-400" : "text-gray-600"
                    }`}
                  >
                    Capital & Trading
                  </a>
                </li>
                <li>
                  <a
                    href="#services"
                    className={`text-sm hover:text-blue-600 transition-colors ${
                      darkMode ? "text-gray-400" : "text-gray-600"
                    }`}
                  >
                    Automation
                  </a>
                </li>
                <li>
                  <a
                    href="#services"
                    className={`text-sm hover:text-blue-600 transition-colors ${
                      darkMode ? "text-gray-400" : "text-gray-600"
                    }`}
                  >
                    Consulting
                  </a>
                </li>
              </ul>
            </motion.div>

            <motion.div variants={fadeInUp}>
              <h3
                className={`text-sm font-semibold uppercase tracking-wider mb-4 ${
                  darkMode ? "text-gray-300" : "text-gray-900"
                }`}
              >
                Company
              </h3>
              <ul className="space-y-2">
                <li>
                  <a
                    href="#about"
                    className={`text-sm hover:text-blue-600 transition-colors ${
                      darkMode ? "text-gray-400" : "text-gray-600"
                    }`}
                  >
                    About Us
                  </a>
                </li>
                <li>
                  <a
                    href="#about"
                    className={`text-sm hover:text-blue-600 transition-colors ${
                      darkMode ? "text-gray-400" : "text-gray-600"
                    }`}
                  >
                    Our Team
                  </a>
                </li>
                <li>
                  <a
                    href="#testimonials"
                    className={`text-sm hover:text-blue-600 transition-colors ${
                      darkMode ? "text-gray-400" : "text-gray-600"
                    }`}
                  >
                    Case Studies
                  </a>
                </li>
                <li>
                  <a
                    href="#"
                    className={`text-sm hover:text-blue-600 transition-colors ${
                      darkMode ? "text-gray-400" : "text-gray-600"
                    }`}
                  >
                    Careers
                  </a>
                </li>
                <li>
                  <a
                    href="#"
                    className={`text-sm hover:text-blue-600 transition-colors ${
                      darkMode ? "text-gray-400" : "text-gray-600"
                    }`}
                  >
                    Blog
                  </a>
                </li>
              </ul>
            </motion.div>

            <motion.div variants={fadeInUp}>
              <h3
                className={`text-sm font-semibold uppercase tracking-wider mb-4 ${
                  darkMode ? "text-gray-300" : "text-gray-900"
                }`}
              >
                Legal
              </h3>
              <ul className="space-y-2">
                <li>
                  <a
                    href="#"
                    className={`text-sm hover:text-blue-600 transition-colors ${
                      darkMode ? "text-gray-400" : "text-gray-600"
                    }`}
                  >
                    Privacy Policy
                  </a>
                </li>
                <li>
                  <a
                    href="#"
                    className={`text-sm hover:text-blue-600 transition-colors ${
                      darkMode ? "text-gray-400" : "text-gray-600"
                    }`}
                  >
                    Terms of Service
                  </a>
                </li>
                <li>
                  <a
                    href="#"
                    className={`text-sm hover:text-blue-600 transition-colors ${
                      darkMode ? "text-gray-400" : "text-gray-600"
                    }`}
                  >
                    Cookie Policy
                  </a>
                </li>
                <li>
                  <a
                    href="#"
                    className={`text-sm hover:text-blue-600 transition-colors ${
                      darkMode ? "text-gray-400" : "text-gray-600"
                    }`}
                  >
                    GDPR
                  </a>
                </li>
              </ul>
            </motion.div>
          </motion.div>

          <motion.div
            variants={fadeInUp}
            className={`pt-8 border-t ${
              darkMode ? "border-gray-800" : "border-gray-200"
            }`}
          >
            <p
              className={`text-sm text-center ${
                darkMode ? "text-gray-400" : "text-gray-600"
              }`}
            >
              &copy; {new Date().getFullYear()} SkillNNiti. All rights reserved.
            </p>
          </motion.div>
        </div>
      </footer>

      {/* Chatbot */}
      <AnimatePresence>
        {chatOpen && (
          <motion.div
            initial={{ opacity: 0, scale: 0.9, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.9, y: 20 }}
            transition={{ type: "spring", damping: 25 }}
            className={`fixed bottom-20 right-4 w-80 h-96 rounded-2xl shadow-2xl z-50 flex flex-col ${
              darkMode
                ? "bg-gray-800 border border-gray-700"
                : "bg-white border border-gray-200"
            }`}
          >
            <div
              className={`p-4 border-b ${
                darkMode
                  ? "border-gray-700 bg-gray-750"
                  : "border-gray-200 bg-gray-50"
              } rounded-t-2xl`}
            >
              <div className="flex items-center justify-between">
                <div className="flex items-center space-x-2">
                  <div className="w-8 h-8 bg-gradient-to-r from-blue-600 to-purple-600 rounded-full flex items-center justify-center">
                    <MessageCircle className="w-4 h-4 text-white" />
                  </div>
                  <span
                    className={`font-semibold ${
                      darkMode ? "text-white" : "text-gray-900"
                    }`}
                  >
                    SkillNNiti Assistant
                  </span>
                </div>
                <button
                  onClick={() => setChatOpen(false)}
                  className={`p-1 rounded-full hover:bg-gray-200 ${
                    darkMode
                      ? "hover:bg-gray-600 text-gray-400"
                      : "text-gray-500"
                  }`}
                >
                  <X className="w-4 h-4" />
                </button>
              </div>
            </div>

            <div
              ref={chatContainerRef}
              className="flex-1 p-4 overflow-y-auto space-y-3"
            >
              {chatMessages.map((message, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.2 }}
                  className={`flex ${
                    message.sender === "user" ? "justify-end" : "justify-start"
                  }`}
                >
                  <div
                    className={`max-w-xs p-3 rounded-lg ${
                      message.sender === "user"
                        ? darkMode
                          ? "bg-blue-600 text-white"
                          : "bg-blue-600 text-white"
                        : darkMode
                        ? "bg-gray-700 text-gray-300"
                        : "bg-gray-100 text-gray-700"
                    }`}
                  >
                    <p className="text-sm">{message.text}</p>
                  </div>
                </motion.div>
              ))}
            </div>

            <form
              onSubmit={handleChatSubmit}
              className={`p-4 border-t ${
                darkMode ? "border-gray-700" : "border-gray-200"
              }`}
            >
              <div className="flex space-x-2">
                <input
                  type="text"
                  value={chatInput}
                  onChange={(e) => setChatInput(e.target.value)}
                  placeholder="Type your message..."
                  className={`flex-1 p-2 border rounded-lg text-sm ${
                    darkMode
                      ? "bg-gray-700 border-gray-600 text-white placeholder-gray-400"
                      : "bg-white border-gray-300 text-gray-900 placeholder-gray-500"
                  }`}
                />
                <button
                  type="submit"
                  className="bg-gradient-to-r from-blue-600 to-purple-600 text-white p-2 rounded-lg hover:from-blue-700 hover:to-purple-700 transition-colors"
                >
                  <ChevronRight className="w-4 h-4" />
                </button>
              </div>
            </form>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Chatbot Toggle */}
      <motion.button
        whileHover={{ scale: 1.1 }}
        whileTap={{ scale: 0.9 }}
        onClick={() => setChatOpen(!chatOpen)}
        className="fixed bottom-4 right-4 w-14 h-14 bg-gradient-to-r from-blue-600 to-purple-600 text-white rounded-full shadow-lg hover:from-blue-700 hover:to-purple-700 transition-all duration-300 z-50 flex items-center justify-center"
      >
        {chatOpen ? (
          <X className="w-6 h-6" />
        ) : (
          <MessageCircle className="w-6 h-6" />
        )}
      </motion.button>

      {/* Scroll to Top */}
      <AnimatePresence>
        {typeof window !== "undefined" && window.scrollY > 300 && (
          <motion.button
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 20 }}
            onClick={scrollToTop}
            className={`fixed bottom-20 right-4 w-12 h-12 rounded-full shadow-lg transition-all duration-300 z-40 flex items-center justify-center ${
              darkMode
                ? "bg-gray-800 text-white hover:bg-gray-700"
                : "bg-white text-gray-700 hover:bg-gray-50"
            }`}
          >
            <ArrowUp className="w-5 h-5" />
          </motion.button>
        )}
      </AnimatePresence>
    </div>
  );
};

export default SkillNNitiWebsite;
