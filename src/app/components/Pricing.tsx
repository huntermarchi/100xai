import { Link } from "react-router";
import { motion } from "motion/react";
import { Check, ArrowRight, Sparkles } from "lucide-react";
import { Button } from "./ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "./ui/card";
import { Badge } from "./ui/badge";

export function Pricing() {
  const plans = [
    {
      name: "Starter",
      price: 49,
      period: "month",
      description: "Perfect for small businesses getting started",
      features: [
        "AI SEO optimization",
        "Basic analytics dashboard",
        "Up to 1,000 leads/month",
        "Email support",
        "5 campaign automations",
        "Standard templates",
      ],
      cta: "Start Free Trial",
      popular: false,
    },
    {
      name: "Pro",
      price: 99,
      period: "month",
      description: "For growing businesses that need more power",
      features: [
        "Everything in Starter",
        "AI ad copy generation",
        "Advanced analytics & insights",
        "Up to 10,000 leads/month",
        "Priority support",
        "Unlimited automations",
        "A/B testing tools",
        "Custom integrations",
        "Multi-channel campaigns",
      ],
      cta: "Start Free Trial",
      popular: true,
    },
    {
      name: "Enterprise",
      price: 299,
      period: "month",
      description: "For large teams with advanced needs",
      features: [
        "Everything in Pro",
        "Full AI suite access",
        "Unlimited leads",
        "Dedicated account manager",
        "Custom AI model training",
        "White-label options",
        "API access",
        "SLA guarantee",
        "Advanced security features",
        "Custom reporting",
      ],
      cta: "Contact Sales",
      popular: false,
    },
  ];

  const additionalFeatures = [
    "99.9% uptime guarantee",
    "SOC 2 Type II certified",
    "GDPR & CCPA compliant",
    "24/7 customer support",
    "Free onboarding & training",
    "Cancel anytime",
  ];

  return (
    <div className="py-20 px-4">
      <div className="container mx-auto">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center mb-16 max-w-3xl mx-auto"
        >
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-blue-500/10 border border-blue-500/20 mb-6">
            <Sparkles className="h-4 w-4 text-blue-400" />
            <span className="text-sm text-blue-400 font-medium">
              Flexible Pricing
            </span>
          </div>
          <h1 className="text-5xl md:text-6xl font-bold mb-6">
            Choose Your Growth Plan
          </h1>
          <p className="text-xl text-gray-400">
            Start with a 14-day free trial. No credit card required. Cancel
            anytime.
          </p>
        </motion.div>

        {/* Pricing Cards */}
        <div className="grid md:grid-cols-3 gap-8 max-w-7xl mx-auto mb-20">
          {plans.map((plan, index) => (
            <motion.div
              key={plan.name}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1 }}
              className="relative"
            >
              <Card
                className={`h-full flex flex-col ${
                  plan.popular
                    ? "border-blue-500 bg-gradient-to-b from-blue-500/5 to-purple-500/5"
                    : "bg-gray-900/50 border-gray-800"
                }`}
              >
                {plan.popular && (
                  <div className="absolute -top-4 left-1/2 -translate-x-1/2">
                    <Badge className="bg-gradient-to-r from-blue-500 to-purple-600 border-0">
                      Most Popular
                    </Badge>
                  </div>
                )}

                <CardHeader className="text-center pb-8">
                  <CardTitle className="text-2xl mb-2">{plan.name}</CardTitle>
                  <p className="text-gray-400 text-sm mb-6">
                    {plan.description}
                  </p>
                  <div className="flex items-baseline justify-center gap-2">
                    <span className="text-5xl font-bold">${plan.price}</span>
                    <span className="text-gray-400">/{plan.period}</span>
                  </div>
                </CardHeader>

                <CardContent className="flex-grow flex flex-col">
                  <ul className="space-y-4 mb-8 flex-grow">
                    {plan.features.map((feature) => (
                      <li key={feature} className="flex items-start gap-3">
                        <Check className="h-5 w-5 text-blue-400 flex-shrink-0 mt-0.5" />
                        <span className="text-gray-300">{feature}</span>
                      </li>
                    ))}
                  </ul>

                  <Link to="/signup" className="block">
                    <Button
                      size="lg"
                      className={`w-full ${
                        plan.popular
                          ? "bg-gradient-to-r from-blue-500 to-purple-600 hover:from-blue-600 hover:to-purple-700"
                          : "bg-gray-800 hover:bg-gray-700"
                      }`}
                    >
                      {plan.cta}
                      <ArrowRight className="ml-2 h-5 w-5" />
                    </Button>
                  </Link>
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </div>

        {/* Additional Features */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="max-w-4xl mx-auto"
        >
          <h2 className="text-3xl font-bold text-center mb-8">
            All Plans Include
          </h2>
          <div className="grid md:grid-cols-2 gap-4">
            {additionalFeatures.map((feature, index) => (
              <motion.div
                key={feature}
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                transition={{ delay: index * 0.1 }}
                viewport={{ once: true }}
                className="flex items-center gap-3 p-4 rounded-lg bg-gray-900/50 border border-gray-800"
              >
                <Check className="h-5 w-5 text-blue-400 flex-shrink-0" />
                <span>{feature}</span>
              </motion.div>
            ))}
          </div>
        </motion.div>

        {/* FAQ Preview */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mt-20 text-center"
        >
          <h2 className="text-3xl font-bold mb-4">Have Questions?</h2>
          <p className="text-gray-400 mb-6">
            Our team is here to help you choose the right plan
          </p>
          <Link to="/contact">
            <Button
              size="lg"
              variant="outline"
              className="border-gray-700 hover:border-gray-600"
            >
              Contact Sales
            </Button>
          </Link>
        </motion.div>
      </div>
    </div>
  );
}
