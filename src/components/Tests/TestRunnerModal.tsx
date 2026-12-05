/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 * STRATI - Automated Scientific Testing Suite Runner (Section 18)
 */

import React, { useState, useEffect } from 'react';
import { runAllScientificTests, TestResult } from '../../services/tests';
import { useApp } from '../../context/AppContext';
import { FlaskConical, CheckCircle, XCircle, Play, X, Clock, ShieldCheck } from 'lucide-react';

export const TestRunnerModal: React.FC<{ isOpen: boolean; onClose: () => void }> = ({ isOpen, onClose }) => {
  const { language } = useApp();
  const [results, setResults] = useState<TestResult[]>([]);
  const [isRunning, setIsRunning] = useState(false);

  const executeTests = async () => {
    setIsRunning(true);
    try {
      const res = await runAllScientificTests();
      setResults(res);
    } catch (e) {
      console.error(e);
    } finally {
      setIsRunning(false);
    }
  };

  useEffect(() => {
    if (isOpen && results.length === 0) {
      executeTests();
    }
  }, [isOpen]);

  if (!isOpen) return null;

  const passedCount = results.filter((r) => r.passed).length;
  const totalCount = results.length;
  const allPassed = totalCount > 0 && passedCount === totalCount;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-xs p-4 select-none">
      <div className="bg-white border border-[#D7E2DA] rounded-2xl w-full max-w-3xl overflow-hidden shadow-2xl flex flex-col max-h-[85vh] text-[#17251D]">
        {/* Header */}
        <div className="p-4 border-b border-[#D7E2DA] flex items-center justify-between">
          <div className="flex items-center gap-2">
            <FlaskConical className="w-5 h-5 text-[#276749]" />
            <div>
              <h2 className="text-base font-bold text-[#17251D]">
                {language === 'fa' ? 'آزمون‌های خودکار علمی و محاسباتی (بند ۱۸)' : 'Scientific Automated Test Suite (Section 18)'}
              </h2>
            </div>
          </div>
          <div className="flex items-center gap-2">
            <button
              onClick={executeTests}
              disabled={isRunning}
              className="flex items-center gap-1.5 px-3 py-1.5 bg-[#276749] hover:bg-[#20543B] disabled:opacity-40 text-white rounded-lg text-xs font-medium transition cursor-pointer"
            >
              <Play className="w-3.5 h-3.5" />
              <span>{language === 'fa' ? 'اجرای مجدد' : 'Rerun Tests'}</span>
            </button>
            <button onClick={onClose} className="p-1 hover:bg-[#F5F8F6] rounded-lg text-[#5F7065] hover:text-[#17251D] cursor-pointer">
              <X className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Overall Status Banner */}
        <div className="p-4 bg-[#F5F8F6] border-b border-[#D7E2DA] flex items-center justify-between text-xs">
          <div className="flex items-center gap-2 font-medium text-[#17251D]">
            <ShieldCheck className={`w-5 h-5 ${allPassed ? 'text-[#276749]' : 'text-amber-600'}`} />
            <span>
              {language === 'fa'
                ? `نتیجه آزمون‌ها: ${passedCount} از ${totalCount} آزمون با موفقیت سپری شد.`
                : `Test Results: ${passedCount} of ${totalCount} tests passed successfully.`}
            </span>
          </div>
          {allPassed && (
            <span className="px-2.5 py-0.5 rounded-full bg-[#EAF2ED] text-[#276749] border border-[#276749]/30 text-[11px] font-bold">
              ALL TESTS VERIFIED
            </span>
          )}
        </div>

        {/* Tests List */}
        <div className="p-4 flex-1 overflow-y-auto space-y-2 text-xs">
          {results.map((test) => (
            <div
              key={test.id}
              className={`p-3 rounded-xl border flex items-start gap-3 transition ${
                test.passed
                  ? 'bg-white border-[#D7E2DA] hover:border-[#276749]'
                  : 'bg-red-50 border-red-200'
              }`}
            >
              {test.passed ? (
                <CheckCircle className="w-4 h-4 text-[#276749] shrink-0 mt-0.5" />
              ) : (
                <XCircle className="w-4 h-4 text-red-600 shrink-0 mt-0.5" />
              )}

              <div className="flex-1 min-w-0">
                <div className="flex items-center justify-between">
                  <h4 className="font-semibold text-[#17251D]">
                    {language === 'fa' ? test.titleFa : test.titleEn}
                  </h4>
                  <span className="flex items-center gap-1 text-[11px] text-[#5F7065] font-mono ltr-num">
                    <Clock className="w-3 h-3" />
                    {test.durationMs}ms
                  </span>
                </div>
                <p className="text-[#46564C] text-[11px] mt-0.5">{test.message}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};
