'use client';

import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Calculator, TrendingUp, Users, Clock, DollarSign, Download } from 'lucide-react';

export default function ROICalculator() {
  const [teamSize, setTeamSize] = useState(5);
  const [avgSalary, setAvgSalary] = useState(150000);
  const [interruptionsPerDay, setInterruptionsPerDay] = useState(8);
  const [minutesPerInterruption, setMinutesPerInterruption] = useState(15);
  const [showResults, setShowResults] = useState(false);

  // Calculate ROI
  const workingDaysPerYear = 250;
  const workingHoursPerDay = 8;
  
  // Current waste
  const dailyInterruptionMinutes = interruptionsPerDay * minutesPerInterruption;
  const dailyInterruptionHours = dailyInterruptionMinutes / 60;
  const annualWastedHours = dailyInterruptionHours * workingDaysPerYear * teamSize;
  const hourlyRate = avgSalary / (workingDaysPerYear * workingHoursPerDay);
  const annualWastedCost = annualWastedHours * hourlyRate;

  // With Zingle (95% reduction)
  const zingleReduction = 0.95;
  const annualSavings = annualWastedCost * zingleReduction;
  const zingleCost = teamSize * 499 * 12; // $499/month per team member
  const netSavings = annualSavings - zingleCost;
  const roi = ((netSavings / zingleCost) * 100);

  useEffect(() => {
    const timer = setTimeout(() => setShowResults(true), 500);
    return () => clearTimeout(timer);
  }, [teamSize, avgSalary, interruptionsPerDay, minutesPerInterruption]);

  return (
    <section className="py-20 bg-gradient-to-br from-green-50 to-blue-50">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="text-center mb-12"
        >
          <h2 className="text-4xl font-bold text-gray-900 mb-4">
            Calculate Your <span className="text-green-600">ROI</span>
          </h2>
          <p className="text-xl text-gray-700">
            How much is bad AI costing your enterprise?
          </p>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          {/* Input Section */}
          <div className="bg-white rounded-lg shadow-xl p-8">
            <div className="flex items-center gap-3 mb-8">
              <Calculator className="w-8 h-8 text-blue-600" />
              <h3 className="text-2xl font-bold text-gray-900">Your Current Situation</h3>
            </div>

            <div className="space-y-6">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Data Team Size
                </label>
                <div className="flex items-center gap-3">
                  <Users className="w-5 h-5 text-gray-400" />
                  <input
                    type="range"
                    min="2"
                    max="50"
                    value={teamSize}
                    onChange={(e) => setTeamSize(Number(e.target.value))}
                    className="flex-1 h-2 bg-gray-200 rounded-lg appearance-none cursor-pointer"
                  />
                  <span className="min-w-[3rem] text-lg font-semibold text-blue-600">
                    {teamSize}
                  </span>
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Average Data Engineer Salary
                </label>
                <div className="flex items-center gap-3">
                  <DollarSign className="w-5 h-5 text-gray-400" />
                  <input
                    type="range"
                    min="100000"
                    max="300000"
                    step="10000"
                    value={avgSalary}
                    onChange={(e) => setAvgSalary(Number(e.target.value))}
                    className="flex-1 h-2 bg-gray-200 rounded-lg appearance-none cursor-pointer"
                  />
                  <span className="min-w-[5rem] text-lg font-semibold text-blue-600">
                    ${avgSalary.toLocaleString()}
                  </span>
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Daily AI-Related Interruptions per Person
                </label>
                <div className="flex items-center gap-3">
                  <Clock className="w-5 h-5 text-gray-400" />
                  <input
                    type="range"
                    min="1"
                    max="20"
                    value={interruptionsPerDay}
                    onChange={(e) => setInterruptionsPerDay(Number(e.target.value))}
                    className="flex-1 h-2 bg-gray-200 rounded-lg appearance-none cursor-pointer"
                  />
                  <span className="min-w-[3rem] text-lg font-semibold text-blue-600">
                    {interruptionsPerDay}
                  </span>
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Average Minutes per Interruption
                </label>
                <div className="flex items-center gap-3">
                  <Clock className="w-5 h-5 text-gray-400" />
                  <input
                    type="range"
                    min="5"
                    max="60"
                    step="5"
                    value={minutesPerInterruption}
                    onChange={(e) => setMinutesPerInterruption(Number(e.target.value))}
                    className="flex-1 h-2 bg-gray-200 rounded-lg appearance-none cursor-pointer"
                  />
                  <span className="min-w-[4rem] text-lg font-semibold text-blue-600">
                    {minutesPerInterruption}m
                  </span>
                </div>
              </div>
            </div>
          </div>

          {/* Results Section */}
          <div className="bg-white rounded-lg shadow-xl p-8">
            <div className="flex items-center gap-3 mb-8">
              <TrendingUp className="w-8 h-8 text-green-600" />
              <h3 className="text-2xl font-bold text-gray-900">Your Potential Savings</h3>
            </div>

            {showResults && (
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8 }}
                className="space-y-6"
              >
                {/* Current Waste */}
                <div className="bg-red-50 rounded-lg p-6 border-l-4 border-red-500">
                  <h4 className="text-lg font-semibold text-red-800 mb-4">
                    Current Annual Waste
                  </h4>
                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <div className="text-2xl font-bold text-red-600">
                        {Math.round(annualWastedHours).toLocaleString()} hours
                      </div>
                      <div className="text-sm text-red-700">Time lost to interruptions</div>
                    </div>
                    <div>
                      <div className="text-2xl font-bold text-red-600">
                        ${Math.round(annualWastedCost).toLocaleString()}
                      </div>
                      <div className="text-sm text-red-700">Annual cost</div>
                    </div>
                  </div>
                </div>

                {/* With Zingle */}
                <div className="bg-green-50 rounded-lg p-6 border-l-4 border-green-500">
                  <h4 className="text-lg font-semibold text-green-800 mb-4">
                    With Zingle AI
                  </h4>
                  <div className="space-y-4">
                    <div className="grid grid-cols-2 gap-4">
                      <div>
                        <div className="text-2xl font-bold text-green-600">
                          ${Math.round(annualSavings).toLocaleString()}
                        </div>
                        <div className="text-sm text-green-700">Annual savings</div>
                      </div>
                      <div>
                        <div className="text-2xl font-bold text-green-600">
                          ${Math.round(zingleCost).toLocaleString()}
                        </div>
                        <div className="text-sm text-green-700">Zingle cost</div>
                      </div>
                    </div>
                    
                    <div className="pt-4 border-t border-green-200">
                      <div className="text-center">
                        <div className="text-3xl font-bold text-green-600 mb-2">
                          ${Math.round(netSavings).toLocaleString()}
                        </div>
                        <div className="text-green-800 font-medium mb-2">Net Annual Savings</div>
                        <div className="text-4xl font-bold text-green-600">
                          {Math.round(roi)}% ROI
                        </div>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Payback Period */}
                <div className="bg-blue-50 rounded-lg p-6 border-l-4 border-blue-500 text-center">
                  <div className="text-lg font-semibold text-blue-800 mb-2">
                    Payback Period
                  </div>
                  <div className="text-3xl font-bold text-blue-600">
                    {Math.round((zingleCost / annualSavings) * 12)} days
                  </div>
                </div>

                {/* CTA */}
                <motion.div
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ delay: 0.5 }}
                  className="pt-6"
                >
                  <button className="w-full bg-green-600 text-white py-4 px-6 rounded-lg font-bold text-lg hover:bg-green-700 transition-colors flex items-center justify-center gap-3">
                    <Download className="w-6 h-6" />
                    Start Saving Today - Install Extension
                  </button>
                  
                  <div className="mt-4 text-center">
                    <button className="text-blue-600 hover:text-blue-700 font-medium flex items-center justify-center gap-2 w-full">
                      <Calculator className="w-4 h-4" />
                      Email These Results to Your CFO
                    </button>
                  </div>
                </motion.div>
              </motion.div>
            )}
          </div>
        </div>

        {/* Bottom disclaimer */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.5 }}
          className="mt-12 text-center text-sm text-gray-600"
        >
          <p>
            * Results based on average Fortune 500 implementations. 
            Actual savings may vary based on your specific data complexity and team structure.
          </p>
        </motion.div>
      </div>
    </section>
  );
}