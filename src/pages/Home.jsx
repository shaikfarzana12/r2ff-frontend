import React from "react";
import "../styles/Pages.css";

export default function Home() {
  return (
    <section className="home">
      <div className="home-content">
        <div className="home-text">
          <h1>Connecting farms to families, fresh from the roots 🌿</h1>
          <p>
            Roots2FarmFresh (R2FF) brings fresh, sustainable produce straight
            from partner farms and our warehouse — transparent, fair, and caring
            for the community.
          </p>
          <div className="home-buttons">
            <button className="btn green">Shop Fresh</button>
            <button className="btn outline">Farmer Portal</button>
          </div>
          <div className="donation">
            <h3>10% Donation Promise:</h3>
            <p>
              We donate 10% of product value to partner NGOs to feed the needy.
            </p>
          </div>
        </div>

        <div className="home-image">
          <img
            src="https://images.unsplash.com/photo-1599058917212-d750089bc07d?auto=format&fit=crop&w=900&q=80"
            alt="Farmer in green fields"
          />
        </div>
      </div>

      <div className="home-cards">
        <div className="card">
          <h4>Direct Sourcing</h4>
          <p>Fair profits for farmers — no middlemen.</p>
        </div>
        <div className="card">
          <h4>Warehouse & Tracking</h4>
          <p>Inventory, storage, and daily sales transparency.</p>
        </div>
        <div className="card">
          <h4>Community Impact</h4>
          <p>10% donations and food waste reduction programs.</p>
        </div>
      </div>
    </section>
  );
}
