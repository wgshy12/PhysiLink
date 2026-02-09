
import React from 'react';
import { CodeBracketIcon } from './icons';

const CodeSnippet: React.FC = () => {
    return (
        <pre className="text-sm font-mono text-slate-300 whitespace-pre-wrap">
            <code>
                <span className="text-purple-400">import</span> math<br /><br />
                <span className="text-purple-400">def</span> <span className="text-sky-400">engineering_stress_test</span>(json_data):<br />
                {"  "}p = json_data[<span className="text-orange-400">'params'</span>]<br /><br />
                {"  "}<span className="text-slate-500"># 1. Peak Current Audit</span><br />
                {"  "}<span className="text-slate-500"># Skid-steering or motor startup current is typically 2-3x the rated current.</span><br />
                {"  "}peak_current_factor = <span className="text-teal-300">2.5</span><br />
                {"  "}required_peak_amp = (p[<span className="text-orange-400">'total_mass_kg'</span>] * <span className="text-teal-300">10</span>) / <span className="text-teal-300">48</span> * peak_current_factor<br /><br />
                {"  "}<span className="text-slate-500"># 2. Gravity Fall Audit</span><br />
                {"  "}vertical_risk = <span className="text-orange-400">"HIGH"</span> <span className="text-purple-400">if</span> p[<span className="text-orange-400">'max_reach_m'</span>] &gt; <span className="text-teal-300">1.5</span> <span className="text-purple-400">else</span> <span className="text-orange-400">"LOW"</span><br /><br />
                {"  "}<span className="text-slate-500"># 3. Precision Decay Audit</span><br />
                {"  "}<span className="text-slate-500"># Assumes a 0.1 degree backlash in the gearbox.</span><br />
                {"  "}tip_error_mm = math.sin(math.radians(<span className="text-teal-300">0.1</span>)) * p[<span className="text-orange-400">'max_reach_m'</span>] * <span className="text-teal-300">1000</span><br /><br />
                {"  "}<span className="text-purple-400">return</span> {"{"}<br />
                {"    "}<span className="text-orange-400">"peak_current_alert"</span>: f<span className="text-orange-400">"Peak surge requires {"{"}required_peak_amp:.1f{"}"}A controller."</span>,<br />
                {"    "}<span className="text-orange-400">"safety_brake_required"</span>: <span className="text-purple-400">True</span> <span className="text-purple-400">if</span> vertical_risk == <span className="text-orange-400">"HIGH"</span> <span className="text-purple-400">else</span> <span className="text-purple-400">False</span>,<br />
                {"    "}<span className="text-orange-400">"precision_warning"</span>: f<span className="text-orange-400">"0.1° backlash results in {"{"}tip_error_mm:.2f{"}"}mm error at max reach."</span><br />
                {"  "}{"}"}
            </code>
        </pre>
    );
};


export const LogicLayerDisplay: React.FC = () => {
    return (
        <div className="bg-slate-800/50 border border-slate-700 rounded-lg p-6 space-y-4 shadow-xl animate-fade-in">
            <div className="flex items-center gap-3">
                <CodeBracketIcon className="w-6 h-6 text-slate-400" />
                <h3 className="text-lg font-semibold text-slate-300">Stage 2: Hardened Python Validation Logic (Logic Layer)</h3>
            </div>
            <p className="text-sm text-slate-400">
                This logic layer demonstrates how "hidden traps" are deterministically identified. You can feature this logic in your repository to prove the backend is performing these critical calculations.
            </p>
            <div className="bg-slate-900/70 p-4 rounded-lg overflow-x-auto">
                <CodeSnippet />
            </div>
        </div>
    );
};