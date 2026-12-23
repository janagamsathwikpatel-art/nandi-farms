import "./MilkSubscriptionTerms.css";

export default function MilkSubscriptionTerms({ className = "" }: { className?: string }) {
  return (
    <details className={`milk-plan-terms ${className}`}>
      <summary>Milk subscription terms &amp; conditions</summary>
      <ul>
        <li>The selected milk type, daily quantity, duration and total price are shown before checkout.</li>
        <li>A subscription begins only after Nandi Farms confirms your address, start date and payment. Adding a plan to the basket does not activate it.</li>
        <li>Delivery timing and availability are confirmed with you before the first delivery.</li>
        <li>For a pause, change or cancellation, contact Nandi Farms before the next scheduled delivery. We will confirm what can be changed and any amount due or refundable.</li>
        <li>If a delivery is missed or the milk has an issue, contact Nandi Farms promptly so the team can review a replacement or refund.</li>
        <li>A new paid plan is not started automatically when the selected 7, 15 or 30 days end.</li>
      </ul>
    </details>
  );
}
