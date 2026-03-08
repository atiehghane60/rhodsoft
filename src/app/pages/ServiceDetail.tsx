import { useParams, Link } from "react-router";
import { ArrowLeft, CheckCircle, TrendingUp, Users, Clock } from "lucide-react";
import { Button } from "../components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "../components/ui/card";
import { Badge } from "../components/ui/badge";
import { ImageWithFallback } from "../components/figma/ImageWithFallback";

const serviceData: Record<string, {
  title: string;
  description: string;
  longDescription: string;
  features: string[];
  icon: string;
  color: string;
  bgColor: string;
  caseStudies: Array<{
    title: string;
    client: string;
    challenge: string;
    solution: string;
    results: string[];
    image: string;
    tags: string[];
  }>;
}> = {
  "website-development": {
    title: "Website Development",
    description: "Building responsive, high-performance websites",
    longDescription: "We develop modern, scalable websites using cutting-edge technologies. From simple landing pages to complex web applications, we deliver solutions that drive business growth.",
    features: [
      "Custom Web Application Development",
      "Responsive Design Implementation",
      "E-Commerce Solutions",
      "CMS Integration (WordPress, Strapi)",
      "API Development & Integration",
      "Performance Optimization"
    ],
    icon: "💻",
    color: "text-blue-600",
    bgColor: "bg-blue-50",
    caseStudies: [
      {
        title: "SaaS Platform Development",
        client: "ProjectFlow",
        challenge: "Needed a scalable platform to manage 10,000+ concurrent users with real-time collaboration features.",
        solution: "Built a robust React-based SaaS platform with WebSocket integration, microservices architecture, and Redis caching.",
        results: [
          "99.9% uptime achieved",
          "Handle 15,000 concurrent users",
          "40% faster load times than competitors"
        ],
        image: "https://images.unsplash.com/photo-1557324232-b8917d3c3dcb?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx3ZWIlMjBkZXZlbG9wbWVudCUyMGNvZGluZ3xlbnwxfHx8fDE3NzE1MDI5ODd8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
        tags: ["SaaS", "Real-time", "Scalability"]
      },
      {
        title: "E-Commerce Marketplace",
        client: "LocalMarket",
        challenge: "Required a multi-vendor marketplace with secure payment processing and inventory management.",
        solution: "Developed a full-featured marketplace with Stripe integration, automated inventory tracking, and vendor dashboards.",
        results: [
          "500+ vendors onboarded",
          "$2M+ in transactions processed",
          "Mobile responsiveness across all devices"
        ],
        image: "https://images.unsplash.com/photo-1758691031582-0ce1b43749e7?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxlY29tbWVyY2UlMjB3ZWIlMjBwcm9qZWN0fGVufDF8fHx8MTc3MTU5NTA4M3ww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
        tags: ["E-Commerce", "Marketplace", "Payment Integration"]
      }
    ]
  },
  "ui-ux-design": {
    title: "UI/UX Design",
    description: "Creating intuitive and visually stunning user experiences",
    longDescription: "We craft exceptional user experiences through research-driven design strategies. Our team combines aesthetics with functionality to create interfaces that users love and businesses trust.",
    features: [
      "User Research & Persona Development",
      "Wireframing & Prototyping",
      "Visual Design & Branding",
      "Usability Testing & Iteration",
      "Design System Creation",
      "Mobile & Web Interface Design"
    ],
    icon: "🎨",
    color: "text-pink-600",
    bgColor: "bg-pink-50",
    caseStudies: [
      {
        title: "E-Commerce Redesign",
        client: "RetailCo",
        challenge: "High cart abandonment rate (78%) and poor mobile experience leading to lost revenue.",
        solution: "Complete UX overhaul with simplified checkout flow, mobile-first design, and personalized product recommendations.",
        results: [
          "45% reduction in cart abandonment",
          "120% increase in mobile conversions",
          "35% improvement in user satisfaction scores"
        ],
        image: "https://images.unsplash.com/photo-1547027072-332f09bd6bb3?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx1aSUyMHV4JTIwZGVzaWduJTIwd29ya3NwYWNlfGVufDF8fHx8MTc3MTU2OTMyN3ww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
        tags: ["E-Commerce", "Mobile Design", "UX Research"]
      },
      {
        title: "Banking App Transformation",
        client: "FinanceFirst Bank",
        challenge: "Complex interface causing user frustration and support tickets.",
        solution: "Streamlined design with intuitive navigation, biometric authentication, and clear visual hierarchy.",
        results: [
          "60% reduction in customer support calls",
          "4.8/5 app store rating",
          "200K+ new user registrations"
        ],
        image: "https://images.unsplash.com/photo-1605108222700-0d605d9ebafe?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtb2JpbGUlMjBhcHAlMjBpbnRlcmZhY2V8ZW58MXx8fHwxNzcxNTkwNzMwfDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
        tags: ["Mobile App", "Finance", "User Testing"]
      }
    ]
  },
  "mobile-app-development": {
    title: "Mobile App Development",
    description: "Developing native and cross-platform mobile applications",
    longDescription: "We create powerful mobile applications for iOS and Android that provide exceptional user experiences. From concept to deployment, we handle every aspect of mobile app development.",
    features: [
      "Native iOS & Android Development",
      "Cross-Platform Solutions (React Native, Flutter)",
      "Mobile UI/UX Design",
      "App Store Optimization",
      "Push Notifications & Real-time Updates",
      "Mobile Backend Integration"
    ],
    icon: "📱",
    color: "text-green-600",
    bgColor: "bg-green-50",
    caseStudies: [
      {
        title: "Fitness Tracking App",
        client: "FitLife",
        challenge: "Needed an engaging fitness app with social features, workout tracking, and wearable device integration.",
        solution: "Developed cross-platform app using React Native with Apple Health & Google Fit integration, social networking, and gamification.",
        results: [
          "500K+ downloads in 6 months",
          "4.7/5 average rating",
          "85% user retention rate"
        ],
        image: "https://images.unsplash.com/photo-1605108222700-0d605d9ebafe?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtb2JpbGUlMjBhcHAlMjBpbnRlcmZhY2V8ZW58MXx8fHwxNzcxNTkwNzMwfDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
        tags: ["React Native", "Health & Fitness", "Wearables"]
      },
      {
        title: "Food Delivery Platform",
        client: "QuickEats",
        challenge: "Required real-time order tracking, payment processing, and coordination between customers, restaurants, and drivers.",
        solution: "Built native iOS and Android apps with real-time GPS tracking, in-app payments, and automated dispatch system.",
        results: [
          "10K+ daily active users",
          "Average delivery time reduced by 25%",
          "$500K+ monthly transactions"
        ],
        image: "https://images.unsplash.com/photo-1547027072-332f09bd6bb3?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx1aSUyMHV4JTIwZGVzaWduJTIwd29ya3NwYWNlfGVufDF8fHx8MTc3MTU2OTMyN3ww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
        tags: ["Native Apps", "Real-time Tracking", "Payments"]
      }
    ]
  },
  "data-analytics": {
    title: "Data Analytics",
    description: "Transforming data into actionable insights",
    longDescription: "We help businesses make data-driven decisions through advanced analytics, visualization, and business intelligence solutions. Turn your data into your competitive advantage.",
    features: [
      "Business Intelligence Dashboards",
      "Predictive Analytics",
      "Data Visualization",
      "Custom Reporting Solutions",
      "Real-time Analytics",
      "Data Warehouse Design"
    ],
    icon: "📈",
    color: "text-purple-600",
    bgColor: "bg-purple-50",
    caseStudies: [
      {
        title: "Retail Analytics Platform",
        client: "MegaRetail",
        challenge: "Disconnected data sources preventing comprehensive business insights.",
        solution: "Built centralized analytics platform integrating POS, inventory, and customer data with Power BI dashboards.",
        results: [
          "Unified view of 500+ store locations",
          "20% improvement in inventory turnover",
          "Identified $5M in cost savings opportunities"
        ],
        image: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxkYXRhJTIwYW5hbHl0aWNzJTIwZGFzaGJvYXJkfGVufDF8fHx8MTc3MTUxNTU0NHww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
        tags: ["Business Intelligence", "Retail", "Power BI"]
      },
      {
        title: "Predictive Maintenance System",
        client: "ManufactureTech",
        challenge: "Unexpected equipment failures causing production downtime and losses.",
        solution: "Implemented IoT sensors with machine learning models to predict equipment failures before they occur.",
        results: [
          "70% reduction in unplanned downtime",
          "$3M annual savings",
          "Extended equipment lifespan by 30%"
        ],
        image: "https://images.unsplash.com/photo-1759752394755-1241472b589d?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxidXNpbmVzcyUyMGRhc2hib2FyZCUyMHNvZnR3YXJlfGVufDF8fHx8MTc3MTU5NTA4M3ww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
        tags: ["Predictive Analytics", "IoT", "Machine Learning"]
      }
    ]
  },
  "ai-consultation": {
    title: "AI Consultation",
    description: "Leveraging artificial intelligence for business growth",
    longDescription: "We help businesses harness the power of AI to automate processes, gain insights, and create competitive advantages. From strategy to implementation, we guide your AI journey.",
    features: [
      "AI Strategy & Roadmap Development",
      "Machine Learning Implementation",
      "Natural Language Processing",
      "Computer Vision Solutions",
      "AI-Powered Automation",
      "AI Ethics & Governance"
    ],
    icon: "🤖",
    color: "text-indigo-600",
    bgColor: "bg-indigo-50",
    caseStudies: [
      {
        title: "Customer Service Automation",
        client: "GlobalSupport",
        challenge: "Overwhelming customer inquiries causing long wait times and staff burnout.",
        solution: "Implemented AI chatbot with GPT-4 integration, handling 70% of common queries automatically.",
        results: [
          "75% reduction in wait times",
          "24/7 customer support availability",
          "40% cost savings on support operations"
        ],
        image: "https://images.unsplash.com/photo-1697577418970-95d99b5a55cf?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxhcnRpZmljaWFsJTIwaW50ZWxsaWdlbmNlJTIwdGVjaG5vbG9neXxlbnwxfHx8fDE3NzE1ODYwMzl8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
        tags: ["Chatbot", "NLP", "Automation"]
      },
      {
        title: "Visual Quality Control",
        client: "PrecisionManufacturing",
        challenge: "Manual quality inspection was slow and prone to human error.",
        solution: "Developed computer vision system using TensorFlow to detect defects in real-time on production line.",
        results: [
          "99.5% defect detection accuracy",
          "10x faster inspection process",
          "Reduced waste by 35%"
        ],
        image: "https://images.unsplash.com/photo-1581093805071-a04e696db334?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxwcm9mZXNzaW9uYWwlMjBidXNpbmVzcyUyMHRlY2hub2xvZ3l8ZW58MXx8fHwxNzcxNTA1NzQwfDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
        tags: ["Computer Vision", "Manufacturing", "Quality Control"]
      }
    ]
  },
  "erp-solutions": {
    title: "ERP Solutions",
    description: "Implementing comprehensive enterprise resource planning systems",
    longDescription: "We implement and customize ERP solutions that unify your business processes, improve efficiency, and provide real-time visibility across your organization.",
    features: [
      "ERP Implementation & Customization",
      "Process Automation & Workflow Design",
      "Inventory & Supply Chain Management",
      "Financial Management Integration",
      "HR & Payroll Systems",
      "Multi-location Support & Reporting"
    ],
    icon: "⚙️",
    color: "text-orange-600",
    bgColor: "bg-orange-50",
    caseStudies: [
      {
        title: "Manufacturing ERP Transformation",
        client: "IndustrialPro",
        challenge: "Siloed systems causing data inconsistencies, inefficient workflows, and poor inventory visibility.",
        solution: "Implemented SAP ERP with custom modules for production planning, inventory management, and financial reporting.",
        results: [
          "50% reduction in order processing time",
          "Real-time inventory visibility across 15 locations",
          "$2M annual cost savings"
        ],
        image: "https://images.unsplash.com/photo-1759752394755-1241472b589d?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxidXNpbmVzcyUyMGRhc2hib2FyZCUyMHNvZnR3YXJlfGVufDF8fHx8MTc3MTU5NTA4M3ww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
        tags: ["SAP", "Manufacturing", "Supply Chain"]
      },
      {
        title: "Retail Chain Integration",
        client: "RetailNetwork",
        challenge: "Managing 200+ stores with disconnected POS, inventory, and accounting systems.",
        solution: "Deployed cloud-based ERP solution with integrated POS, automated replenishment, and centralized financial management.",
        results: [
          "Unified operations across 200+ locations",
          "30% improvement in stock accuracy",
          "Automated 80% of manual reporting tasks"
        ],
        image: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxkYXRhJTIwYW5hbHl0aWNzJTIwZGFzaGJvYXJkfGVufDF8fHx8MTc3MTUxNTU0NHww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
        tags: ["Cloud ERP", "Retail", "Automation"]
      }
    ]
  }
};

export function ServiceDetail() {
  const { serviceId } = useParams<{ serviceId: string }>();
  const service = serviceId ? serviceData[serviceId] : null;

  if (!service) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <h1 className="text-4xl font-bold text-gray-900 mb-4">Service Not Found</h1>
          <Link to="/">
            <Button>Return Home</Button>
          </Link>
        </div>
      </div>
    );
  }

  const scrollToBooking = () => {
    const element = document.getElementById("booking");
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="pt-24 pb-16 bg-gradient-to-br from-blue-50 to-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <Link to="/" className="inline-flex items-center gap-2 text-gray-600 hover:text-blue-600 mb-8">
            <ArrowLeft className="h-4 w-4" />
            Back to Home
          </Link>
          
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
              <div className={`inline-flex items-center gap-2 px-4 py-2 ${service.bgColor} rounded-full mb-6`}>
                <span className="text-2xl">{service.icon}</span>
                <span className={`font-semibold ${service.color}`}>{service.title}</span>
              </div>
              <h1 className="text-4xl sm:text-5xl font-bold text-gray-900 mb-6">
                {service.description}
              </h1>
              <p className="text-lg text-gray-600 mb-8">
                {service.longDescription}
              </p>
              <Button size="lg" onClick={scrollToBooking} className="bg-blue-600 hover:bg-blue-700">
                Get Started
              </Button>
            </div>

            <div className={`${service.bgColor} rounded-2xl p-8`}>
              <h3 className="text-xl font-semibold text-gray-900 mb-4">Key Features</h3>
              <ul className="space-y-3">
                {service.features.map((feature, index) => (
                  <li key={index} className="flex items-start gap-3">
                    <CheckCircle className={`h-5 w-5 ${service.color} flex-shrink-0 mt-0.5`} />
                    <span className="text-gray-700">{feature}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* Case Studies Section */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 mb-4">
              Case Studies
            </h2>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto">
              Real results from real clients. See how we've helped businesses achieve their goals.
            </p>
          </div>

          <div className="space-y-16">
            {service.caseStudies.map((study, index) => (
              <Card key={index} className="overflow-hidden border-2 border-gray-100 hover:shadow-xl transition-shadow">
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-0">
                  {/* Image */}
                  <div className={`${index % 2 === 1 ? 'lg:order-2' : ''}`}>
                    <div className="aspect-video lg:aspect-square">
                      <ImageWithFallback
                        src={study.image}
                        alt={study.title}
                        className="w-full h-full object-cover"
                      />
                    </div>
                  </div>

                  {/* Content */}
                  <div className={`p-8 lg:p-12 ${index % 2 === 1 ? 'lg:order-1' : ''}`}>
                    <div className="flex flex-wrap gap-2 mb-4">
                      {study.tags.map((tag, tagIndex) => (
                        <Badge key={tagIndex} variant="secondary">
                          {tag}
                        </Badge>
                      ))}
                    </div>
                    
                    <h3 className="text-2xl font-bold text-gray-900 mb-2">
                      {study.title}
                    </h3>
                    <p className="text-sm text-gray-500 mb-6">Client: {study.client}</p>

                    <div className="space-y-6">
                      <div>
                        <h4 className="font-semibold text-gray-900 mb-2 flex items-center gap-2">
                          <span className="text-red-500">●</span> The Challenge
                        </h4>
                        <p className="text-gray-600">{study.challenge}</p>
                      </div>

                      <div>
                        <h4 className="font-semibold text-gray-900 mb-2 flex items-center gap-2">
                          <span className="text-blue-500">●</span> Our Solution
                        </h4>
                        <p className="text-gray-600">{study.solution}</p>
                      </div>

                      <div>
                        <h4 className="font-semibold text-gray-900 mb-3 flex items-center gap-2">
                          <span className="text-green-500">●</span> Results Achieved
                        </h4>
                        <div className="grid grid-cols-1 gap-3">
                          {study.results.map((result, resultIndex) => (
                            <div key={resultIndex} className="flex items-start gap-2">
                              <TrendingUp className="h-5 w-5 text-green-600 flex-shrink-0 mt-0.5" />
                              <span className="text-gray-700">{result}</span>
                            </div>
                          ))}
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-16 bg-gradient-to-br from-blue-600 to-blue-700">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 text-center text-white">
            <div>
              <Users className="h-12 w-12 mx-auto mb-4 opacity-90" />
              <p className="text-4xl font-bold mb-2">{service.caseStudies.length * 25}+</p>
              <p className="text-blue-100">Happy Clients</p>
            </div>
            <div>
              <Clock className="h-12 w-12 mx-auto mb-4 opacity-90" />
              <p className="text-4xl font-bold mb-2">{service.caseStudies.length * 50}+</p>
              <p className="text-blue-100">Projects Completed</p>
            </div>
            <div>
              <TrendingUp className="h-12 w-12 mx-auto mb-4 opacity-90" />
              <p className="text-4xl font-bold mb-2">98%</p>
              <p className="text-blue-100">Client Satisfaction</p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section id="booking" className="py-20 bg-gray-50">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 mb-6">
            Ready to Get Started?
          </h2>
          <p className="text-lg text-gray-600 mb-8">
            Let's discuss how our {service.title.toLowerCase()} services can help transform your business.
          </p>
          <Link to="/#booking">
            <Button size="lg" className="bg-blue-600 hover:bg-blue-700">
              Book Your Free Consultation
            </Button>
          </Link>
        </div>
      </section>
    </div>
  );
}