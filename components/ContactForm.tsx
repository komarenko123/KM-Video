import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Button } from '@/components/ui/button';
import { metrikaGoals } from '@/utils/metrika';

const Contact: React.FC = () => {
  const [formData, setFormData] = useState({
    name: '',
    country: '',
    city: '',
    phone: '',
    color: '',
    memory: '',
    notes: ''
  });

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    // Формируем сообщение для WhatsApp
    const message = `Новый заказ iPhone 17 Pro Max:
    
Имя: ${formData.name}
Страна: ${formData.country}
Город: ${formData.city}
Телефон: ${formData.phone}
Цвет: ${formData.color}
Объем памяти: ${formData.memory}
Примечание: ${formData.notes}`;

    const whatsappUrl = `https://wa.me/79884617766?text=${encodeURIComponent(message)}`;
    window.open(whatsappUrl, '_blank');
    
    metrikaGoals.whatsappClick("order_form");
  };

  const colors = [
    { value: 'gray', label: 'Синий' },
    { value: 'dark-brown', label: 'Темно-коричневый' },
    { value: 'orange', label: 'Оранжевый' }
  ];

  const memoryOptions = [
    { value: '256gb', label: '256 ГБ' },
    { value: '512gb', label: '512 ГБ' },
    { value: '1tb', label: '1 ТБ' },
    { value: '2tb', label: '2 ТБ' }
  ];

  return (
    <section id="contact" className="py-20 bg-white">
      <div className="container max-w-2xl mx-auto px-4">
        <motion.div 
          className="text-center mb-12"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
        >
          <h2 className="text-4xl md:text-5xl font-bold mb-6 text-black">
            Оформление заказа
          </h2>
          <p className="text-lg text-black">
            Для оформления заказа iPhone 17 Pro Max, воспользуйтесь формой.
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.1 }}
          viewport={{ once: true }}
        >
          <form onSubmit={handleSubmit} className="space-y-6">
            {/* Имя */}
            <div>
              <input
                type="text"
                name="name"
                value={formData.name}
                onChange={handleInputChange}
                placeholder="Ваше имя"
                required
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-black focus:border-transparent text-black placeholder-gray-500"
              />
            </div>

            {/* Страна */}
            <div>
              <input
                type="text"
                name="country"
                value={formData.country}
                onChange={handleInputChange}
                placeholder="Страна"
                required
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-black focus:border-transparent text-black placeholder-gray-500"
              />
            </div>

            {/* Город */}
            <div>
              <input
                type="text"
                name="city"
                value={formData.city}
                onChange={handleInputChange}
                placeholder="Город"
                required
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-black focus:border-transparent text-black placeholder-gray-500"
              />
            </div>

            {/* Телефон */}
            <div>
              <input
                type="tel"
                name="phone"
                value={formData.phone}
                onChange={handleInputChange}
                placeholder="Телефон"
                required
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-black focus:border-transparent text-black placeholder-gray-500"
              />
            </div>

            {/* Выбор цвета */}
            <div>
              <select
                name="color"
                value={formData.color}
                onChange={handleInputChange}
                required
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-black focus:border-transparent text-black bg-white"
              >
                <option value="" disabled>Выберите цвет</option>
                {colors.map((color) => (
                  <option key={color.value} value={color.value}>
                    {color.label}
                  </option>
                ))}
              </select>
            </div>

            {/* Выбор объема памяти */}
            <div>
              <select
                name="memory"
                value={formData.memory}
                onChange={handleInputChange}
                required
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-black focus:border-transparent text-black bg-white"
              >
                <option value="" disabled>Выберите объем памяти</option>
                {memoryOptions.map((option) => (
                  <option key={option.value} value={option.value}>
                    {option.label}
                  </option>
                ))}
              </select>
            </div>

            {/* Примечание к заказу */}
            <div>
              <textarea
                name="notes"
                value={formData.notes}
                onChange={handleInputChange}
                placeholder="Примечание к заказу"
                rows={4}
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-black focus:border-transparent text-black placeholder-gray-500 resize-y"
              />
            </div>

            {/* Кнопка отправки */}
            <div>
              <Button
                type="submit"
                className="w-full bg-black text-white py-3 px-6 rounded-lg font-semibold hover:bg-gray-800 transition-colors duration-200"
              >
                Отправить
              </Button>
            </div>

            {/* Согласие на обработку данных */}
            <p className="text-sm text-gray-500 text-center">
              Нажимая на кнопку, вы даете согласие на обработку персональных данных и соглашаетесь с политикой конфиденциальности
            </p>
          </form>
        </motion.div>
      </div>
    </section>
  );
};

export default Contact;
