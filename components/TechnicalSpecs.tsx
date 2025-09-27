import React from 'react';

export default function TechnicalSpecs() {
  return (
    <section className="technicalSpecs">
      <div className="specsContainer">
        <h2 className="specsTitle">ТЕХНИЧЕСКИЕ ХАРАКТЕРИСТИКИ IPHONE 17 PRO MAX</h2>
        
        <div className="specsGrid">
          <div className="specItem">
            <div className="specIcon">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <line x1="3" y1="6" x2="21" y2="6"></line>
                <circle cx="12" cy="6" r="2"></circle>
                <line x1="3" y1="12" x2="21" y2="12"></line>
                <circle cx="12" cy="12" r="2"></circle>
                <line x1="3" y1="18" x2="21" y2="18"></line>
                <circle cx="12" cy="18" r="2"></circle>
              </svg>
            </div>
            <div className="specContent">
              <h3 className="specName">Диапазон ISO</h3>
              <p className="specValue">100-3200 (видео) 100-1600 (фото)</p>
            </div>
          </div>

          <div className="specItem">
            <div className="specIcon">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <rect x="3" y="5" width="18" height="14" rx="2" ry="2"></rect>
                <circle cx="8" cy="9" r="2"></circle>
                <polyline points="15 10 12 13 7 8 3 12"></polyline>
                <polyline points="18 10 15 13 12 10 7 15"></polyline>
              </svg>
            </div>
            <div className="specContent">
              <h3 className="specName">Максимальный размер изображения</h3>
              <p className="specValue">4000 x 3000</p>
            </div>
          </div>

          <div className="specItem">
            <div className="specIcon">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M12 2C8.13 2 5 5.13 5 9c0 5.25 7 13 7 13s7-7.75 7-13c0-3.87-3.13-7-7-7z"></path>
                <circle cx="12" cy="9" r="2.5"></circle>
              </svg>
            </div>
            <div className="specContent">
              <h3 className="specName">Максимальная дистанция</h3>
              <p className="specValue">FCC: 1000 м; СЕ: 500 м</p>
            </div>
          </div>

          <div className="specItem">
            <div className="specIcon">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <circle cx="8" cy="8" r="3"></circle>
                <circle cx="16" cy="8" r="3"></circle>
                <circle cx="8" cy="16" r="3"></circle>
                <circle cx="16" cy="16" r="3"></circle>
                <line x1="8" y1="8" x2="16" y2="16"></line>
                <line x1="16" y1="8" x2="8" y2="16"></line>
              </svg>
            </div>
            <div className="specContent">
              <h3 className="specName">Вес квадрокоптера</h3>
              <p className="specValue">1216 г (включая батарею)</p>
            </div>
          </div>

          <div className="specItem">
            <div className="specIcon">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <circle cx="12" cy="12" r="10"></circle>
                <polyline points="12 6 12 12 16 14"></polyline>
                <path d="M4.93 4.93l1.41 1.41"></path>
                <path d="M19.07 4.93l-1.41 1.41"></path>
                <path d="M4.93 19.07l1.41-1.41"></path>
                <path d="M19.07 19.07l-1.41-1.41"></path>
              </svg>
            </div>
            <div className="specContent">
              <h3 className="specName">Максимальная скорость</h3>
              <p className="specValue">16 м/с (режим АТТІ, без ветра)</p>
            </div>
          </div>

          <div className="specItem">
            <div className="specIcon">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <circle cx="12" cy="12" r="5"></circle>
                <line x1="12" y1="1" x2="12" y2="3"></line>
                <line x1="12" y1="21" x2="12" y2="23"></line>
                <line x1="4.22" y1="4.22" x2="5.64" y2="5.64"></line>
                <line x1="18.36" y1="18.36" x2="19.78" y2="19.78"></line>
                <line x1="1" y1="12" x2="3" y2="12"></line>
                <line x1="21" y1="12" x2="23" y2="12"></line>
                <line x1="4.22" y1="19.78" x2="5.64" y2="18.36"></line>
                <line x1="18.36" y1="5.64" x2="19.78" y2="4.22"></line>
              </svg>
            </div>
            <div className="specContent">
              <h3 className="specName">Диапазон температуры</h3>
              <p className="specValue">0°С до 40°С</p>
            </div>
          </div>

          <div className="specItem">
            <div className="specIcon">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <line x1="21" y1="1" x2="14" y2="8"></line>
                <path d="M21 1l-7 7"></path>
                <path d="M14 14l7 7"></path>
                <path d="M14 14l-7 7"></path>
                <path d="M3 3l7 7"></path>
                <path d="M3 21l7-7"></path>
                <path d="M10 10l-7 7"></path>
                <path d="M10 10l7-7"></path>
              </svg>
            </div>
            <div className="specContent">
              <h3 className="specName">Встроенная навигация</h3>
              <p className="specValue">Встроенный GPS</p>
            </div>
          </div>

          <div className="specItem">
            <div className="specIcon">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <polyline points="8 10 12 14 16 10"></polyline>
                <path d="M12 2L3 15h18L12 2z"></path>
                <path d="M12 10L3 23h18L12 10z"></path>
              </svg>
            </div>
            <div className="specContent">
              <h3 className="specName">Максимальный угол подъема</h3>
              <p className="specValue">Скорость: 5 м/с</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
