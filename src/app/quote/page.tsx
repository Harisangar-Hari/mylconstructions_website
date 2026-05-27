"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Calculator, ArrowRight, ArrowLeft, Home, Building, CheckCircle2, Factory } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";

type ProjectType = "Residential" | "Commercial" | "Industrial" | "";
type MaterialGrade = "Standard" | "Premium" | "Luxury" | "";

export default function QuotePage() {
  const [step, setStep] = useState(1);
  
  // Form State
  const [projectType, setProjectType] = useState<ProjectType>("");
  const [sqft, setSqft] = useState<string>("");
  const [grade, setGrade] = useState<MaterialGrade>("");
  const [contact, setContact] = useState({ name: "", email: "", phone: "" });

  const handleNext = () => setStep((s) => Math.min(s + 1, 4));
  const handlePrev = () => setStep((s) => Math.max(s - 1, 1));

  // Placeholder pricing logic (LKR per sqft)
  const calculateEstimate = () => {
    const area = parseFloat(sqft);
    if (isNaN(area) || area <= 0) return 0;
    
    let baseRate = 0;
    if (projectType === "Residential") baseRate = 12000;
    if (projectType === "Commercial") baseRate = 15000;
    if (projectType === "Industrial") baseRate = 10000;

    let multiplier = 1;
    if (grade === "Standard") multiplier = 1;
    if (grade === "Premium") multiplier = 1.4;
    if (grade === "Luxury") multiplier = 2;

    return area * baseRate * multiplier;
  };

  const estimate = calculateEstimate();
  const formatLKR = (num: number) => {
    return new Intl.NumberFormat('en-LK', { style: 'currency', currency: 'LKR', maximumFractionDigits: 0 }).format(num);
  };

  return (
    <div className="pt-20 min-h-screen bg-background flex flex-col">
      <div className="flex-1 container mx-auto px-4 md:px-6 py-12 md:py-24 flex items-center justify-center">
        
        <div className="w-full max-w-3xl">
          {/* Header */}
          <div className="text-center mb-12">
            <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-primary/20 text-primary mb-6">
              <Calculator size={32} />
            </div>
            <h1 className="text-4xl md:text-5xl font-heading font-bold mb-4">Project Estimator</h1>
            <p className="text-muted-foreground text-lg">Get a rough estimate for your construction project in minutes.</p>
          </div>

          {/* Progress Bar */}
          <div className="mb-12">
            <div className="flex justify-between mb-2">
              {[1, 2, 3, 4].map((i) => (
                <div key={i} className={`text-xs font-bold ${step >= i ? "text-primary" : "text-muted-foreground"}`}>
                  STEP {i}
                </div>
              ))}
            </div>
            <div className="h-2 w-full bg-secondary rounded-full overflow-hidden flex">
              <motion.div 
                className="h-full bg-primary"
                initial={{ width: "25%" }}
                animate={{ width: `${(step / 4) * 100}%` }}
                transition={{ duration: 0.3 }}
              />
            </div>
          </div>

          {/* Form Wizard */}
          <div className="bg-card border border-border p-8 md:p-12 rounded-3xl shadow-xl overflow-hidden min-h-[400px] relative">
            <AnimatePresence mode="wait">
              
              {/* STEP 1: Project Type */}
              {step === 1 && (
                <motion.div
                  key="step1"
                  initial={{ opacity: 0, x: 50 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -50 }}
                  className="space-y-8"
                >
                  <h2 className="text-2xl font-heading font-bold text-center">What type of project are you planning?</h2>
                  
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                    <SelectCard 
                      icon={Home} title="Residential" 
                      selected={projectType === "Residential"} onClick={() => setProjectType("Residential")}
                    />
                    <SelectCard 
                      icon={Building} title="Commercial" 
                      selected={projectType === "Commercial"} onClick={() => setProjectType("Commercial")}
                    />
                    <SelectCard 
                      icon={Factory} title="Industrial" 
                      selected={projectType === "Industrial"} onClick={() => setProjectType("Industrial")}
                    />
                  </div>
                </motion.div>
              )}

              {/* STEP 2: Size & Quality */}
              {step === 2 && (
                <motion.div
                  key="step2"
                  initial={{ opacity: 0, x: 50 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -50 }}
                  className="space-y-8"
                >
                  <h2 className="text-2xl font-heading font-bold text-center">Project Details</h2>
                  
                  <div className="space-y-4 max-w-md mx-auto">
                    <label className="block text-sm font-medium">Estimated Area (Square Feet)</label>
                    <Input 
                      type="number" 
                      placeholder="e.g. 2500" 
                      className="h-14 text-lg bg-background"
                      value={sqft}
                      onChange={(e) => setSqft(e.target.value)}
                    />
                  </div>

                  <div className="pt-6">
                    <label className="block text-sm font-medium text-center mb-4">Desired Finish / Material Grade</label>
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                      {["Standard", "Premium", "Luxury"].map((g) => (
                        <button
                          key={g}
                          onClick={() => setGrade(g as MaterialGrade)}
                          className={`p-4 rounded-xl border-2 transition-all ${
                            grade === g 
                              ? "border-primary bg-primary/10 text-primary font-bold" 
                              : "border-border bg-background text-muted-foreground hover:border-primary/50"
                          }`}
                        >
                          {g}
                        </button>
                      ))}
                    </div>
                  </div>
                </motion.div>
              )}

              {/* STEP 3: Contact Info */}
              {step === 3 && (
                <motion.div
                  key="step3"
                  initial={{ opacity: 0, x: 50 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -50 }}
                  className="space-y-8 max-w-md mx-auto"
                >
                  <h2 className="text-2xl font-heading font-bold text-center">Where should we send the estimate?</h2>
                  
                  <div className="space-y-4">
                    <div>
                      <label className="text-sm font-medium">Full Name</label>
                      <Input 
                        placeholder="John Doe" className="bg-background mt-1"
                        value={contact.name} onChange={e => setContact({...contact, name: e.target.value})}
                      />
                    </div>
                    <div>
                      <label className="text-sm font-medium">Email Address</label>
                      <Input 
                        type="email" placeholder="john@example.com" className="bg-background mt-1"
                        value={contact.email} onChange={e => setContact({...contact, email: e.target.value})}
                      />
                    </div>
                    <div>
                      <label className="text-sm font-medium">Phone Number</label>
                      <Input 
                        type="tel" placeholder="+94 77 123 4567" className="bg-background mt-1"
                        value={contact.phone} onChange={e => setContact({...contact, phone: e.target.value})}
                      />
                    </div>
                  </div>
                </motion.div>
              )}

              {/* STEP 4: Results */}
              {step === 4 && (
                <motion.div
                  key="step4"
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className="text-center space-y-8 py-8"
                >
                  <div className="w-20 h-20 bg-green-500/20 text-green-500 rounded-full flex items-center justify-center mx-auto mb-6">
                    <CheckCircle2 size={40} />
                  </div>
                  <h2 className="text-3xl font-heading font-bold">Your Estimate is Ready!</h2>
                  
                  <div className="bg-secondary/30 p-8 rounded-2xl border border-border max-w-md mx-auto my-8">
                    <p className="text-sm text-muted-foreground uppercase tracking-wider mb-2">Estimated Cost</p>
                    <p className="text-4xl md:text-5xl font-heading font-bold text-primary mb-4">
                      {formatLKR(estimate)}
                    </p>
                    <p className="text-xs text-muted-foreground">
                      *This is a rough estimate based on the provided details. Final costs will vary based on site conditions, finalized designs, and market rates.
                    </p>
                  </div>

                  <p className="text-muted-foreground">
                    A detailed breakdown has been sent to <strong>{contact.email}</strong>. One of our engineers will contact you shortly to discuss your project.
                  </p>
                </motion.div>
              )}

            </AnimatePresence>

            {/* Navigation Buttons */}
            {step < 4 && (
              <div className="flex justify-between items-center mt-12 pt-6 border-t border-border">
                <Button 
                  variant="ghost" 
                  onClick={handlePrev}
                  disabled={step === 1}
                  className="text-muted-foreground hover:text-foreground"
                >
                  <ArrowLeft size={16} className="mr-2" /> Back
                </Button>
                
                <Button 
                  onClick={handleNext}
                  className="rounded-full px-8"
                  disabled={
                    (step === 1 && !projectType) || 
                    (step === 2 && (!sqft || !grade)) ||
                    (step === 3 && (!contact.name || !contact.email))
                  }
                >
                  {step === 3 ? "Generate Estimate" : "Next Step"} <ArrowRight size={16} className="ml-2" />
                </Button>
              </div>
            )}
          </div>

        </div>
      </div>
    </div>
  );
}

function SelectCard({ icon: Icon, title, selected, onClick }: any) {
  return (
    <div 
      onClick={onClick}
      className={`cursor-pointer border-2 rounded-2xl p-6 flex flex-col items-center justify-center text-center transition-all duration-300 ${
        selected 
          ? "border-primary bg-primary/10 shadow-lg scale-105" 
          : "border-border bg-background hover:border-primary/50"
      }`}
    >
      <Icon size={48} className={`mb-4 ${selected ? "text-primary" : "text-muted-foreground"}`} />
      <h3 className={`font-heading font-bold text-lg ${selected ? "text-foreground" : "text-muted-foreground"}`}>{title}</h3>
    </div>
  );
}
