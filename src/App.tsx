import { useState } from "react";
import { calculateBreakEvenUnits, calculateTargetPrice, calculateUnitEconomics } from "./calculations.js";
import { ArrowDownRight, ArrowUpRight, BadgePercent, Calculator, CircleHelp, Coins, Package, RotateCcw, ShoppingBag, Sparkles, Wallet } from "lucide-react";

type Tool = "profit" | "fees" | "break-even";
type Currency = "USD" | "GBP" | "EUR" | "CAD" | "AUD" | "PKR";
const currencySymbols: Record<Currency, string> = { USD: "$", GBP: "£", EUR: "€", CAD: "CA$", AUD: "A$", PKR: "Rs " };
const money = (value: number, currency: Currency) => `${currencySymbols[currency]}${Number.isFinite(value) ? value.toLocaleString("en-US", { minimumFractionDigits: 2, maximumFractionDigits: 2 }) : "0.00"}`;
const number = (value: string) => Math.max(0, Number(value) || 0);

function Field({ label, value, onChange, suffix, hint, min = "0", step = "0.01" }: { label: string; value: string; onChange: (value: string) => void; suffix?: string; hint?: string; min?: string; step?: string }) {
  return <label className="field"><span className="field-label">{label}</span><span className="input-wrap"><input type="number" min={min} step={step} value={value} onChange={e => onChange(e.target.value)} />{suffix && <span className="suffix">{suffix}</span>}</span>{hint && <span className="hint">{hint}</span>}</label>;
}

function Result({ label, value, note, positive = true, large = false }: { label: string; value: string; note?: string; positive?: boolean; large?: boolean }) {
  return <div className={`result ${large ? "result-large" : ""}`}><span className="result-label">{label}</span><strong className={positive ? "positive" : "negative"}>{value}</strong>{note && <span className="result-note">{note}</span>}</div>;
}

export default function App() {
  const [tool, setTool] = useState<Tool>("profit");
  const [currency, setCurrency] = useState<Currency>("USD");
  const [cost, setCost] = useState("18");
  const [shipping, setShipping] = useState("4");
  const [packaging, setPackaging] = useState("1.25");
  const [marketing, setMarketing] = useState("3");
  const [price, setPrice] = useState("49.99");
  const [feeRate, setFeeRate] = useState("12");
  const [fixedFee, setFixedFee] = useState("0.30");
  const [otherFees, setOtherFees] = useState("0");
  const [targetMargin, setTargetMargin] = useState("25");
  const [fixedCosts, setFixedCosts] = useState("1200");
  const [units, setUnits] = useState("100");

  const selling = number(price), rate = number(feeRate) / 100, fixed = number(fixedFee), extra = number(otherFees);
  const economics = calculateUnitEconomics({
    productCost: number(cost), shipping: number(shipping), packaging: number(packaging),
    marketing: number(marketing), sellingPrice: selling, feeRatePercent: number(feeRate),
    fixedFee: fixed, otherFees: extra
  });
  const { unitCost, marketplaceFee, profit, margin, breakEvenPrice, contribution } = economics;
  const targetPrice = calculateTargetPrice({
    unitCost, fixedFee: fixed, otherFees: extra, feeRatePercent: number(feeRate),
    targetMarginPercent: number(targetMargin)
  });
  const breakEvenUnits = calculateBreakEvenUnits(number(fixedCosts), contribution);
  const validTarget = targetPrice !== null;

  const tabs = [
    { id: "profit" as const, label: "Profit calculator", icon: Wallet },
    { id: "fees" as const, label: "Marketplace fees", icon: BadgePercent },
    { id: "break-even" as const, label: "Break-even", icon: Calculator }
  ];

  const reset = () => { setCost("18"); setShipping("4"); setPackaging("1.25"); setMarketing("3"); setPrice("49.99"); setFeeRate("12"); setFixedFee("0.30"); setOtherFees("0"); setTargetMargin("25"); setFixedCosts("1200"); setUnits("100"); };
  const currencyOptions: Currency[] = ["USD", "GBP", "EUR", "CAD", "AUD", "PKR"];

  return <div className="app-shell">
    <header className="topbar">
      <a className="brand" href="#" aria-label="MarginPilot home"><span className="brand-mark"><Package size={19} /></span><span>margin<span className="brand-accent">pilot</span></span></a>
      <nav className="top-links"><a href="#calculators">Calculators</a><a href="#how-it-works">How it works</a><a href="#about">About</a></nav>
      <div className="top-actions"><span className="live-dot" /> Free tools <span className="top-divider" /><select aria-label="Currency" value={currency} onChange={e => setCurrency(e.target.value as Currency)}>{currencyOptions.map(x => <option key={x} value={x}>{x}</option>)}</select></div>
    </header>

    <main>
      <section className="hero">
        <div className="hero-copy"><div className="eyebrow"><Sparkles size={14} /> THE SELLER'S NUMBERS DESK</div><h1>Know your numbers.<br /><em>Grow with confidence.</em></h1><p>Clear, practical calculators to help you price smarter, understand your costs, and keep more of every sale.</p><div className="hero-meta"><span><span className="meta-check">✓</span> Free to use</span><span><span className="meta-check">✓</span> No sign-up</span><span><span className="meta-check">✓</span> Instant results</span></div></div>
        <div className="hero-art" aria-hidden="true"><div className="orbit orbit-one" /><div className="orbit orbit-two" /><div className="art-card"><div className="art-card-top"><span>UNIT ECONOMICS</span><span className="art-pill">LIVE MODEL</span></div><div className="art-main-number">$49.99</div><div className="art-main-caption">Selling price</div><div className="art-bars"><i /><i /><i /><i /><i /><i /><i /><i /><i /><i /><i /><i /></div><div className="art-card-bottom"><span>NET PROFIT</span><strong>+$17.44</strong></div></div><div className="float-chip chip-one"><ArrowUpRight size={15} /> Margin clarity</div><div className="float-chip chip-two"><Coins size={15} /> Every cost counts</div></div>
      </section>

      <section className="workspace" id="calculators">
        <div className="section-heading"><div><span className="eyebrow muted">YOUR WORKSPACE</span><h2>Run the numbers</h2><p>Adjust your inputs and see the impact instantly.</p></div><button className="reset-btn" onClick={reset}><RotateCcw size={14} /> Reset values</button></div>
        <div className="tool-tabs" role="tablist" aria-label="Calculator type">{tabs.map(({ id, label, icon: Icon }) => <button key={id} className={tool === id ? "tool-tab active" : "tool-tab"} onClick={() => setTool(id)} role="tab" aria-selected={tool === id}><Icon size={17} />{label}</button>)}</div>
        <div className="calculator-layout">
          <section className="input-panel"><div className="panel-title"><div className="panel-icon"><ShoppingBag size={17} /></div><div><h3>{tool === "profit" ? "Product economics" : tool === "fees" ? "Marketplace fee setup" : "Break-even assumptions"}</h3><p>{tool === "profit" ? "Enter the costs behind one sale." : tool === "fees" ? "Model the platform charges on each order." : "See how many sales cover your fixed costs."}</p></div></div>
            <div className="field-grid">
              <Field label="Product cost" value={cost} onChange={setCost} suffix={currencySymbols[currency]} />
              <Field label="Shipping / fulfilment" value={shipping} onChange={setShipping} suffix={currencySymbols[currency]} />
              <Field label="Packaging" value={packaging} onChange={setPackaging} suffix={currencySymbols[currency]} />
              <Field label="Marketing per sale" value={marketing} onChange={setMarketing} suffix={currencySymbols[currency]} />
              <div className="field-divider" />
              <Field label="Selling price" value={price} onChange={setPrice} suffix={currencySymbols[currency]} />
              <Field label="Marketplace fee" value={feeRate} onChange={setFeeRate} suffix="%" step="0.1" />
              <Field label="Fixed transaction fee" value={fixedFee} onChange={setFixedFee} suffix={currencySymbols[currency]} />
              <Field label="Other per-order fees" value={otherFees} onChange={setOtherFees} suffix={currencySymbols[currency]} />
              {tool === "break-even" && <><div className="field-divider" /><Field label="Monthly fixed costs" value={fixedCosts} onChange={setFixedCosts} suffix={currencySymbols[currency]} /><Field label="Target monthly sales" value={units} onChange={setUnits} suffix="units" step="1" /></>}
              {tool === "fees" && <><div className="field-divider" /><Field label="Target profit margin" value={targetMargin} onChange={setTargetMargin} suffix="%" step="0.5" /></>}
            </div>
            <div className="assumption-note"><CircleHelp size={15} /><span>Enter your own rates. Marketplace fees vary by platform, category, region and plan; check your seller agreement for exact charges.</span></div>
          </section>
          <section className="output-panel"><div className="output-top"><div><span className="eyebrow muted">YOUR RESULTS</span><h3>{tool === "profit" ? "Profit snapshot" : tool === "fees" ? "Fee breakdown" : "Sales target"}</h3></div><span className="instant-tag"><span /> LIVE</span></div>
            {tool === "profit" && <><div className="primary-result"><span>Estimated profit per sale</span><strong className={profit >= 0 ? "positive" : "negative"}>{money(profit, currency)}</strong><div className="result-sub">After listed costs and estimated marketplace fees</div></div><div className="metric-grid"><Result label="Profit margin" value={`${margin.toFixed(1)}%`} positive={margin >= 0} /><Result label="Marketplace fees" value={money(marketplaceFee, currency)} /><Result label="Total costs" value={money(unitCost + marketplaceFee, currency)} /><Result label="Break-even price" value={breakEvenPrice === null ? "Not available" : money(breakEvenPrice, currency)} /></div><div className="result-callout"><div className="callout-icon">{profit >= 0 ? <ArrowUpRight size={17} /> : <ArrowDownRight size={17} />}</div><div><strong>{profit >= 0 ? "You’re above break-even" : "This sale is currently below cost"}</strong><p>{profit >= 0 ? "Your listed selling price covers the costs entered above." : "Increase your selling price or review the costs and fees to reach profitability."}</p></div></div></>}
            {tool === "fees" && <><div className="primary-result"><span>Estimated marketplace fees</span><strong>{money(marketplaceFee, currency)}</strong><div className="result-sub">Estimated charges on one order</div></div><div className="metric-grid"><Result label="Percentage fee" value={money(selling * rate, currency)} /><Result label="Fixed fee" value={money(fixed, currency)} /><Result label="Other fees" value={money(extra, currency)} /><Result label="Fee share of price" value={`${selling > 0 ? (marketplaceFee / selling * 100).toFixed(1) : "0.0"}%`} /></div><div className="target-price"><span>Price for {number(targetMargin)}% target margin</span><strong>{validTarget ? money(targetPrice, currency) : "Adjust target margin"}</strong><small>Includes the costs and fee assumptions entered.</small></div></>}
            {tool === "break-even" && <><div className="primary-result"><span>Units to cover monthly fixed costs</span><strong>{breakEvenUnits !== null ? breakEvenUnits.toLocaleString() : "—"}</strong><div className="result-sub">Based on current contribution per sale</div></div><div className="metric-grid"><Result label="Contribution / sale" value={money(contribution, currency)} positive={contribution >= 0} /><Result label="Monthly fixed costs" value={money(number(fixedCosts), currency)} /><Result label="Target sales" value={number(units).toLocaleString()} /><Result label="Target contribution" value={money(contribution * number(units), currency)} positive={contribution >= 0} /></div><div className="result-callout"><div className="callout-icon"><Calculator size={17} /></div><div><strong>{breakEvenUnits !== null ? `Aim for ${breakEvenUnits.toLocaleString()} sales per month` : "A positive contribution is needed"}</strong><p>{breakEvenUnits !== null ? `At the current contribution, this covers the fixed costs entered.` : "Your selling price must exceed variable costs and per-order fees before fixed costs can be recovered."}</p></div></div></>}
            <p className="disclaimer">Estimates only. Results depend on the accuracy of your inputs and exclude taxes or costs you have not entered.</p>
          </section>
        </div>
      </section>

      <section className="how-section" id="how-it-works"><div className="section-heading"><div><span className="eyebrow muted">A CLEARER WAY TO SELL</span><h2>Small inputs. Better decisions.</h2><p>Use a simple repeatable process before you list, launch or scale a product.</p></div></div><div className="steps"><article><span>01</span><h3>Know every cost</h3><p>Bring product, fulfilment, packaging, marketing and platform charges into one view.</p></article><article><span>02</span><h3>Test your price</h3><p>See how a price change affects profit, margin and the amount left after fees.</p></article><article><span>03</span><h3>Plan your target</h3><p>Estimate the sales volume needed to cover your fixed operating costs.</p></article></div></section>
      <section className="about-strip" id="about"><div><span className="eyebrow">BUILT FOR PRACTICAL SELLERS</span><h2>Clarity over guesswork.</h2><p>MarginPilot helps independent sellers and growing ecommerce teams make sense of the numbers behind each order.</p></div><div className="about-stat"><strong>3</strong><span>free calculators<br />in this workspace</span></div></section>
    </main>
    <footer><a className="brand footer-brand" href="#"><span className="brand-mark"><Package size={17} /></span><span>margin<span className="brand-accent">pilot</span></span></a><span>Make every sale make sense.</span><span>© {new Date().getFullYear()} MarginPilot</span></footer>
  </div>;
}