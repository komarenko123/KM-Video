// src/pages/Index.tsx
import React, { useEffect } from "react";
import Hero from "../components/Hero";
import TechnicalSpecs from "../components/TechnicalSpecs";
import ContactForm from "../components/ContactForm";
import SEO from "../components/SEO";

interface IndexProps {
  scrollTo?: string;
}

export default function Index({ scrollTo }: IndexProps) {
  useEffect(() => {
    if (scrollTo) {
      // Небольшая задержка для загрузки контента
      const timer = setTimeout(() => {
        const element = document.getElementById(scrollTo);
        if (element) {
          element.scrollIntoView({ behavior: 'smooth' });
        }
      }, 100);
      return () => clearTimeout(timer);
    }
  }, [scrollTo]);

  // Определяем SEO данные в зависимости от текущего маршрута
  const getSEOData = () => {
    const baseUrl = 'https://km-video.ru';
    const currentPath = window.location.pathname;
    
    switch (currentPath) {
      case '/advantages':
        return {
          title: 'Преимущества — KM-Video | Ипотека онлайн в Краснодарском крае',
          description: 'Преимущества работы с KM-Video: профессиональная поддержка, быстрое одобрение ипотеки, минимальные документы. Бесплатная консультация.',
          canonicalUrl: `${baseUrl}/advantages`
        };
      case '/services':
        return {
          title: 'Услуги — KM-Video | Ипотечный брокер в Краснодарском крае',
          description: 'Полный спектр ипотечных услуг: подбор банка, оформление документов, сопровождение сделки. Работаем по всему Краснодарскому краю.',
          canonicalUrl: `${baseUrl}/services`
        };
      case '/mortgage-calculator':
        return {
          title: 'Калькулятор ипотеки — KM-Video | Рассчитать платеж онлайн',
          description: 'Рассчитайте ежемесячный платеж по ипотеке онлайн. Калькулятор ипотеки KM-Video поможет выбрать оптимальные условия кредитования.',
          canonicalUrl: `${baseUrl}/mortgage-calculator`
        };
      case '/partnership':
        return {
          title: 'Партнерство — KM-Video | Стать партнером ипотечного брокера',
          description: 'Станьте партнером KM-Video и получайте доход от ипотечных сделок. Партнерская программа для риелторов и агентов.',
          canonicalUrl: `${baseUrl}/partnership`
        };
      case '/contact':
        return {
          title: 'Контакты — KM-Video | Связаться с ипотечным брокером',
          description: 'Свяжитесь с KM-Video для консультации по ипотеке. Телефон, email, адрес офиса в Краснодарском крае.',
          canonicalUrl: `${baseUrl}/contact`
        };
      default:
        return {
          title: 'KM-Video — Ипотека онлайн без лишних документов | Краснодарский край',
          description: 'Ипотека онлайн в Краснодарском крае: подбор банка и программы, подготовка документов, одобрение и сопровождение сделки. Бесплатная консультация.',
          canonicalUrl: baseUrl
        };
    }
  };

  const seoData = getSEOData();

  return (
    <div className="min-h-screen">
      <SEO {...seoData} />
      <main>
        <Hero />
        <TechnicalSpecs />
        <section className="py-16 px-4">
          <div className="max-w-2xl mx-auto">
            <ContactForm />
          </div>
        </section>
      </main>
    </div>
  );
}
