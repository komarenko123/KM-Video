import React from 'react';

export default function Hero() {
  return (
    <section className="hero">
      <div className="headings">
        <h1 className="sale">РАСПРОДАЖА</h1>
        <h2 className="title">IPHONE 17 PRO MAX</h2>
        <a href="#contact" className="cta">Выбрать цвет</a>
      </div>

      <div className="phonesWrap">
        {/* КАРТИНКА-ЗАГЛУШКА: клади файл в public/img/ */}
          <img
            src="/img/phones-row.png"
            alt="Линейка iPhone"
          className="phonesImg"
            loading="eager"
            decoding="async"
            draggable={false}
          />
      </div>

      <div className="colorText">
        <h3>ВЫБЕРИТЕ ЦВЕТ</h3>
      </div>

      <div className="colorSelection">
        <div className="colorOption">
          <div className="colorImage">
            <img src="/img/iphone_orange.png" alt="iPhone оранжевый" />
          </div>
          <h4 className="colorName">Orange</h4>
          <div className="specs">
            <div className="specItem">
              <span>iPhone 17 Pro Max, 256 ГБ</span>
              <div className="price">
                <span className="oldPrice">2400$</span>
                <span className="newPrice">1200$</span>
              </div>
            </div>
            <div className="specItem">
              <span>iPhone 17 Pro Max, 512 ГБ</span>
              <div className="price">
                <span className="oldPrice">2400$</span>
                <span className="newPrice">1200$</span>
              </div>
            </div>
            <div className="specItem">
              <span>iPhone 17 Pro Max, 1 ТБ</span>
              <div className="price">
                <span className="oldPrice">3500$</span>
                <span className="newPrice">1740$</span>
              </div>
            </div>
            <div className="specItem">
              <span>iPhone 17 Pro Max, 2 ТБ</span>
              <div className="price">
                <span className="oldPrice">4300$</span>
                <span className="newPrice">2100$</span>
              </div>
            </div>
          </div>
          <button className="orderButton" onClick={() => document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' })}>ЗАКАЗАТЬ</button>
        </div>
        
        <div className="colorOption">
          <div className="colorImage">
            <img src="/img/iphone_white.png" alt="iPhone белый" />
          </div>
          <h4 className="colorName">Silver</h4>
          <div className="specs">
            <div className="specItem">
              <span>iPhone 17 Pro Max, 256 ГБ</span>
              <div className="price">
                <span className="oldPrice">2400$</span>
                <span className="newPrice">1200$</span>
              </div>
            </div>
            <div className="specItem">
              <span>iPhone 17 Pro Max, 512 ГБ</span>
              <div className="price">
                <span className="oldPrice">2400$</span>
                <span className="newPrice">1200$</span>
              </div>
            </div>
            <div className="specItem">
              <span>iPhone 17 Pro Max, 1 ТБ</span>
              <div className="price">
                <span className="oldPrice">3500$</span>
                <span className="newPrice">1740$</span>
              </div>
            </div>
            <div className="specItem">
              <span>iPhone 17 Pro Max, 2 ТБ</span>
              <div className="price">
                <span className="oldPrice">4300$</span>
                <span className="newPrice">2100$</span>
              </div>
            </div>
          </div>
          <button className="orderButton" onClick={() => document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' })}>ЗАКАЗАТЬ</button>
        </div>
        
        <div className="colorOption">
          <div className="colorImage">
            <img src="/img/iphone_blue.png" alt="iPhone синий" />
          </div>
          <h4 className="colorName">Blue</h4>
          <div className="specs">
            <div className="specItem">
              <span>iPhone 17 Pro Max, 256 ГБ</span>
              <div className="price">
                <span className="oldPrice">2400$</span>
                <span className="newPrice">1200$</span>
              </div>
            </div>
            <div className="specItem">
              <span>iPhone 17 Pro Max, 512 ГБ</span>
              <div className="price">
                <span className="oldPrice">2400$</span>
                <span className="newPrice">1200$</span>
              </div>
            </div>
            <div className="specItem">
              <span>iPhone 17 Pro Max, 1 ТБ</span>
              <div className="price">
                <span className="oldPrice">3500$</span>
                <span className="newPrice">1740$</span>
              </div>
            </div>
            <div className="specItem">
              <span>iPhone 17 Pro Max, 2 ТБ</span>
              <div className="price">
                <span className="oldPrice">4300$</span>
                <span className="newPrice">2100$</span>
              </div>
            </div>
          </div>
          <button className="orderButton" onClick={() => document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' })}>ЗАКАЗАТЬ</button>
        </div>
      </div>
    </section>
  );
}
