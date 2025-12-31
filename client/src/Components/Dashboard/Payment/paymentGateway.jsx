import React, { useEffect, useState } from "react";
import { Purchases } from "@revenuecat/purchases-js";


export default function PaymentGateway() {
  const [packages, setPackages] = useState([]);
  const [loading, setLoading] = useState(true);

  // Replace with your RevenueCat API key (Public SDK Key for Web)
  const REVENUECAT_API_KEY = "ofrng7e46a61957";

  useEffect(() => {
    const initRevenueCat = async () => {
      try {
        // 1. Configure SDK
        await Purchases.configure({
          apiKey: REVENUECAT_API_KEY,
        });

        // 2. Identify user (optional)
        // You can use your backend user ID here if you want
        await Purchases.logIn("user_12345");

        // 3. Get available offerings from RevenueCat
        const offerings = await Purchases.getOfferings();

        if (offerings.current && offerings.current.availablePackages.length > 0) {
          setPackages(offerings.current.availablePackages);
        }
      } catch (error) {
        console.error("Error initializing RevenueCat:", error);
      } finally {
        setLoading(false);
      }
    };

    initRevenueCat();
  }, []);

  const purchasePackage = async (pkg) => {
    try {
      const result = await Purchases.purchasePackage(pkg.identifier);
      console.log("Purchase Successful:", result);
      alert("✅ Purchase successful! Entitlements unlocked.");
    } catch (error) {
      if (!error.userCancelled) {
        console.error("Purchase failed:", error);
        alert("❌ Purchase failed. Please try again.");
      }
    }
  };

  if (loading) return <h2>Loading...</h2>;

  return (
    <div style={{ padding: "2rem", fontFamily: "Arial" }}>
      <h1>Subscription Plans</h1>
      {packages.map((pkg) => (
        <div
          key={pkg.identifier}
          style={{
            border: "1px solid #ccc",
            padding: "1rem",
            marginBottom: "1rem",
            borderRadius: "8px",
          }}
        >
          <h2>{pkg.product.title}</h2>
          <p>{pkg.product.description}</p>
          <strong>{pkg.product.priceString}</strong>
          <br />
          <button
            style={{
              marginTop: "1rem",
              padding: "0.5rem 1rem",
              background: "#4CAF50",
              color: "#fff",
              border: "none",
              borderRadius: "4px",
              cursor: "pointer",
            }}
            onClick={() => purchasePackage(pkg)}
          >
            Subscribe Now
          </button>
        </div>
      ))}
    </div>
  );
}
