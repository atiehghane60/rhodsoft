import {
  Palette,
  Code,
  Database,
  TrendingUp,
  Search,
  Brain,
  ArrowRight,
  Smartphone,
  Settings,
} from "lucide-react";
import { Link } from "react-router";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "./ui/card";
import { Button } from "./ui/button";

const services = [
  {
    icon: Code,
    title: "Website Development",
    description:
      "Building responsive, high-performance websites using the latest technologies and best practices.",
    color: "text-blue-600",
    bgColor: "bg-blue-50",
    link: "/services/website-development",
  },
  {
    icon: Palette,
    title: "UI/UX Design",
    description:
      "Creating intuitive and visually stunning user experiences that engage and delight your customers.",
    color: "text-pink-600",
    bgColor: "bg-pink-50",
    link: "/services/ui-ux-design",
  },
  {
    icon: Smartphone,
    title: "Mobile App Development",
    description:
      "Developing native and cross-platform mobile applications that deliver seamless user experiences.",
    color: "text-green-600",
    bgColor: "bg-green-50",
    link: "/services/mobile-app-development",
  },
  {
    icon: TrendingUp,
    title: "Data Analytics",
    description:
      "Transforming raw data into actionable insights that drive informed business decisions.",
    color: "text-purple-600",
    bgColor: "bg-purple-50",
    link: "/services/data-analytics",
  },
  {
    icon: Brain,
    title: "AI Consultation",
    description:
      "Leveraging artificial intelligence to automate processes and unlock new business opportunities.",
    color: "text-indigo-600",
    bgColor: "bg-indigo-50",
    link: "/services/ai-consultation",
  },
  {
    icon: Settings,
    title: "ERP Solutions",
    description:
      "Implementing comprehensive ERP systems to streamline operations and improve business efficiency.",
    color: "text-orange-600",
    bgColor: "bg-orange-50",
    link: "/services/erp-solutions",
  },
];

export function Services() {
  return (
    <section id="services" className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 mb-4">
            Our Services
          </h2>
          <p className="text-lg text-gray-600">
             Comprehensive IT solutions designed to help your business grow. 
             We deliver innovative technology, reliable systems, and expert support to keep your operations running smoothly.          </p>
        </div>

        {/* Services Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {services.map((service, index) => {
            const Icon = service.icon;
            return (
              <Card
                key={index}
                className="border-2 border-gray-100 hover:border-blue-200 hover:shadow-lg transition-all duration-300 group"
              >
                <CardHeader>
                  <div
                    className={`w-14 h-14 rounded-lg ${service.bgColor} flex items-center justify-center mb-4 group-hover:scale-110 transition-transform duration-300`}
                  >
                    <Icon className={`h-7 w-7 ${service.color}`} />
                  </div>
                  <CardTitle className="text-xl">{service.title}</CardTitle>
                </CardHeader>
                <CardContent>
                  <CardDescription className="text-base mb-4">
                    {service.description}
                  </CardDescription>
                  <Link to={service.link}>
                    <Button variant="ghost" className="group/btn p-0 h-auto hover:bg-transparent">
                      <span className="text-blue-600 group-hover/btn:text-blue-700">
                        View Case Studies
                      </span>
                      <ArrowRight className="ml-2 h-4 w-4 text-blue-600 group-hover/btn:text-blue-700 group-hover/btn:translate-x-1 transition-transform" />
                    </Button>
                  </Link>
                </CardContent>
              </Card>
            );
          })}
        </div>
      </div>
    </section>
  );
}