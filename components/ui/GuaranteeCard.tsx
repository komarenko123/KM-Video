import React from 'react';
import { motion } from 'framer-motion';

interface GuaranteeCardProps {
  onReturnPolicyClick: () => void;
}

const GuaranteeCard: React.FC<GuaranteeCardProps> = ({ onReturnPolicyClick }) => {
  return (
    <motion.div 
      className="bg-neutrals-white p-6 rounded-lg shadow-soft-1 border border-neutrals-gray-200"
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6 }}
      viewport={{ once: true }}
    >
      <div className="flex items-start gap-4">
        <div className="w-12 h-12 bg-brand-accent-blue/10 rounded-lg flex items-center justify-center text-brand-accent-blue flex-shrink-0">
          <svg className="w-6 h-6" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <path d="M9 12l2 2 4-4"/>
            <path d="M21 12c.552 0 1-.448 1-1V5c0-.552-.448-1-1-1H3c-.552 0-1 .448-1 1v6c0 .552.448 1 1 1h18z"/>
            <path d="M3 13h18c.552 0 1 .448 1 1v6c0 .552-.448 1-1 1H3c-.552 0-1-.448-1-1v-6c0-.552.448-1 1-1z"/>
          </svg>
        </div>
        <div className="flex-1">
          <h4 className="h4 text-text-on-light-primary mb-2">Гарантия качества</h4>
          <p className="body text-text-on-light-secondary mb-4">
            Мы гарантируем высокое качество наших услуг. Если результат не соответствует вашим ожиданиям, 
            мы вернем деньги согласно нашей политике возврата.
          </p>
          <button 
            onClick={onReturnPolicyClick}
            className="text-brand-accent-blue hover:text-brand-accent-blue/80 text-sm font-medium underline decoration-brand-accent-blue/50 hover:decoration-brand-accent-blue transition-colors"
          >
            Политика возврата
          </button>
        </div>
      </div>
    </motion.div>
  );
};

export default GuaranteeCard;
