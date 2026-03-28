import { motion } from "motion/react";
import {
  Sparkles,
  Zap,
  Target,
  TrendingUp,
  Users,
  BarChart3,
  Bot,
  Megaphone,
  Mail,
  ShoppingCart,
  Globe,
  LineChart,
} from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "./ui/card";
import { ImageWithFallback } from "./figma/ImageWithFallback";

export function Features() {
  const mainFeatures = [
    {
      icon: Sparkles,
      title: "AI-Powered SEO",
      description:
        "Generate SEO-optimized content that ranks. Our AI analyzes top-performing content and creates keyword-rich articles, meta descriptions, and headlines that drive organic traffic.",
      image:
        "https://images.unsplash.com/photo-1551288049-bebda4e38f71?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxkYXRhJTIwYW5hbHl0aWNzJTIwZGFzaGJvYXJkfGVufDF8fHx8MTc3NDYzMzEyMnww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
    },
    {
      icon: Zap,
      title: "Campaign Automation",
      description:
        "Set up intelligent workflows that run on autopilot. From email sequences to social media posts, automate every aspect of your marketing with smart triggers and conditions.",
      image:
        "https://images.unsplash.com/photo-1749006590475-4592a5dbf99f?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxmdXR1cmlzdGljJTIwdGVjaG5vbG9neSUyMG5ldHdvcmt8ZW58MXx8fHwxNzc0NTczNDY4fDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
    },
    {
      icon: Target,
      title: "Precision Targeting",
      description:
        "Reach your ideal customers with AI-driven audience segmentation. Analyze behavior patterns, demographics, and preferences to create highly targeted campaigns.",
      image:
        "https://images.unsplash.com/photo-1760629863094-5b1e8d1aae74?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxhcnRpZmljaWFsJTIwaW50ZWxsaWdlbmNlJTIwcm9ib3QlMjB0ZWNobm9sb2d5fGVufDF8fHx8MTc3NDY4NDcwOXww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
    },
  ];

  const additionalFeatures = [
    {
      icon: BarChart3,
      title: "Advanced Analytics",
      description:
        "Real-time dashboards with actionable insights and predictive analytics",
    },
    {
      icon: TrendingUp,
      title: "Growth Optimization",
      description:
        "AI continuously optimizes your campaigns for maximum ROI",
    },
    {
      icon: Users,
      title: "Lead Generation",
      description: "Automatically qualify and nurture leads with AI",
    },
    {
      icon: Bot,
      title: "AI Chatbot",
      description: "24/7 customer engagement with intelligent responses",
    },
    {
      icon: Megaphone,
      title: "Ad Copy Generator",
      description:
        "Create high-converting ad copy for all major platforms",
    },
    {
      icon: Mail,
      title: "Email Marketing",
      description: "Personalized email campaigns with AI-powered content",
    },
    {
      icon: ShoppingCart,
      title: "E-commerce Integration",
      description: "Connect with major e-commerce platforms seamlessly",
    },
    {
      icon: Globe,
      title: "Multi-Channel Campaigns",
      description: "Manage campaigns across all channels from one place",
    },
    {
      icon: LineChart,
      title: "Performance Tracking",
      description: "Monitor every metric that matters to your business",
    },
  ];

  const integrations = [
    "Google Analytics",
    "Facebook Ads",
    "Google Ads",
    "HubSpot",
    "Salesforce",
    "Shopify",
    "WordPress",
    "Mailchimp",
    "Slack",
    "Zapier",
    "Stripe",
    "LinkedIn",
  ];

  return (
    <div className="py-20 px-4">
      <div className="container mx-auto">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center mb-20 max-w-3xl mx-auto"
        >
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-blue-500/10 border border-blue-500/20 mb-6">
            <Sparkles className="h-4 w-4 text-blue-400" />
            <span className="text-sm text-blue-400 font-medium">
              Powerful Features
            </span>
          </div>
          <h1 className="text-5xl md:text-6xl font-bold mb-6">
            Everything You Need to Succeed
          </h1>
          <p className="text-xl text-gray-400">
            Comprehensive AI-powered tools designed to grow your business faster
            than ever before
          </p>
        </motion.div>

        {/* Main Features */}
        <div className="space-y-32 mb-32">
          {mainFeatures.map((feature, index) => (
            <motion.div
              key={feature.title}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className={`grid md:grid-cols-2 gap-12 items-center ${
                index % 2 === 1 ? "md:flex-row-reverse" : ""
              }`}
            >
              <div
                className={`${
                  index % 2 === 1 ? "md:order-2" : ""
                }`}
              >
                <div className="flex items-center gap-3 mb-4">
                  <div className="w-12 h-12 rounded-lg bg-gradient-to-br from-blue-500/20 to-purple-500/20 flex items-center justify-center">
                    <feature.icon className="h-6 w-6 text-blue-400" />
                  </div>
                  <h2 className="text-3xl md:text-4xl font-bold">
                    {feature.title}
                  </h2>
                </div>
                <p className="text-lg text-gray-400 leading-relaxed">
                  {feature.description}
                </p>
              </div>
              <div
                className={`${
                  index % 2 === 1 ? "md:order-1" : ""
                }`}
              >
                <div className="rounded-2xl overflow-hidden border border-gray-800 shadow-2xl">
                  <ImageWithFallback
                    src={feature.image}
                    alt={feature.title}
                    className="w-full h-auto"
                  />
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Additional Features Grid */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mb-20"
        >
          <h2 className="text-4xl font-bold text-center mb-12">
            And Much More...
          </h2>
          <div className="grid md:grid-cols-3 gap-6">
            {additionalFeatures.map((feature, index) => (
              <motion.div
                key={feature.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.05 }}
                viewport={{ once: true }}
              >
                <Card className="bg-gray-900/50 border-gray-800 hover:border-gray-700 transition-all h-full">
                  <CardHeader>
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 rounded-lg bg-gradient-to-br from-blue-500/20 to-purple-500/20 flex items-center justify-center">
                        <feature.icon className="h-5 w-5 text-blue-400" />
                      </div>
                      <CardTitle className="text-lg">{feature.title}</CardTitle>
                    </div>
                  </CardHeader>
                  <CardContent>
                    <p className="text-gray-400">{feature.description}</p>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </div>
        </motion.div>

        {/* Integrations */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center"
        >
          <h2 className="text-4xl font-bold mb-4">
            Seamless Integrations
          </h2>
          <p className="text-xl text-gray-400 mb-12 max-w-2xl mx-auto">
            Connect with the tools you already use. 100XAI integrates with all
            major marketing platforms.
          </p>
          <div className="flex flex-wrap justify-center gap-4 max-w-4xl mx-auto">
            {integrations.map((integration, index) => (
              <motion.div
                key={integration}
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                transition={{ delay: index * 0.05 }}
                viewport={{ once: true }}
                className="px-6 py-3 rounded-full bg-gray-900/50 border border-gray-800 hover:border-gray-700 transition-colors"
              >
                {integration}
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </div>
  );
}
