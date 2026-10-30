import { useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { addCompound } from "../../store/compoundsSlice.js";
import { COMPOUND_CATS } from "../../data/compounds.js";
import { validateCompound } from "../../utils/validators.js";
import { molarMassOf } from "../../utils/parseFormula.js";
import GlassCard from "../common/GlassCard.jsx";
import TextInput from "./TextInput.jsx";
import SelectInput from "./SelectInput.jsx";

const EMPTY = { name: "", formula: "", category: "", price: "", uses: "" };

export default function AddCompoundForm({ T, onDone }) {
  const dispatch = useDispatch();
  const existing = useSelector((s) => s.compounds.items);

  const [values, setValues] = useState(EMPTY);
  const [touched, setTouched] = useState({});
  const [submitted, setSubmitted] = useState(false);

  // Validation is derived from the current values on every render.
  const errors = validateCompound(values, existing);
  const showError = (f) => (touched[f] || submitted ? errors[f] : "");
  const molarMass = errors.formula ? 0 : molarMassOf(values.formula);

  const handleChange = (e) => setValues((v) => ({ ...v, [e.target.name]: e.target.value }));
  const handleBlur = (e) => setTouched((t) => ({ ...t, [e.target.name]: true }));

  const handleSubmit = (e) => {
    e.preventDefault();
    setSubmitted(true);
    if (Object.keys(errors).length) return;
    dispatch(
      addCompound({
        name: values.name.trim(),
        formula: values.formula.replace(/\s/g, ""),
        category: values.category,
        price: Number(values.price),
        uses: values.uses.trim(),
        molarMass,
      })
    );
    setValues(EMPTY);
    setTouched({});
    setSubmitted(false);
    onDone?.();
  };

  const common = { T, onChange: handleChange, onBlur: handleBlur };

  return (
    <GlassCard T={T} className="rounded-2xl p-6 mb-8">
      <form onSubmit={handleSubmit} noValidate>
        <p style={{ color: T.textHi, fontFamily: "'Space Grotesk',sans-serif" }} className="font-semibold mb-4">Add a compound</p>
        <div className="grid sm:grid-cols-2 gap-4">
          <TextInput {...common} label="Name" name="name" value={values.name} error={showError("name")} placeholder="e.g. Potassium Nitrate" />
          <TextInput {...common} label="Chemical formula" name="formula" value={values.formula} error={showError("formula")} placeholder="e.g. KNO3" mono hint="Brackets allowed, e.g. Ca(OH)2" />
          <SelectInput {...common} label="Category" name="category" value={values.category} error={showError("category")} options={Object.keys(COMPOUND_CATS)} />
          <TextInput {...common} label="Price (₹ per 100 g)" name="price" type="number" min="0" step="any" value={values.price} error={showError("price")} placeholder="e.g. 45" />
          <div className="sm:col-span-2">
            <TextInput {...common} label="Uses" name="uses" multiline value={values.uses} error={showError("uses")} placeholder="What is it used for?" />
          </div>
        </div>

        <div className="flex items-center justify-between gap-3 mt-5" style={{ flexWrap: "wrap" }}>
          <p style={{ color: T.textLow, fontFamily: "'JetBrains Mono',monospace", fontSize: 12 }}>
            Molar mass (auto): {molarMass ? `${molarMass} g/mol` : "—"}
          </p>
          <div className="flex gap-2">
            <button type="button" onClick={onDone} style={{ color: T.textMid, border: `1px solid ${T.border}` }} className="rounded-xl px-5 py-2.5 text-sm">Cancel</button>
            <button type="submit" style={{ background: T.accent, color: T.bg }} className="rounded-xl px-5 py-2.5 text-sm font-medium">Save compound</button>
          </div>
        </div>
      </form>
    </GlassCard>
  );
}
