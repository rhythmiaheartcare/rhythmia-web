/* =============================================================================
   Evidence — ingredient research
   -----------------------------------------------------------------------------
   Every finding below is a published, citable result for the individual
   ingredient, not a claim about Rhythmia itself. Keep the `source` and `url`
   fields populated: an uncited figure on this page is worse than no figure.
   ========================================================================== */

import { Zap, Battery, Shield, Activity, Cpu, Network, HeartPulse } from 'lucide-react'

export const ingredients = [
    {
        name: "Magnesium Bisglycinate",
        role: "Electrical Signalling",
        icon: <Zap size={20} />,
        tagline: "Regulates your heart\u2019s electrical rhythm",
        color: "#e63946",
        why: "Magnesium is involved in over 300 enzymatic reactions and is essential for regulating blood pressure, cardiac contractility, and electrical excitability. Low magnesium is consistently linked to higher risks of atrial fibrillation, heart failure, and arrhythmias.",
        whyBisglycinate: "Magnesium bisglycinate is one of the most bioavailable and well-tolerated forms. Unlike cheaper magnesium oxide, it is efficiently absorbed and far less likely to cause gastrointestinal side effects, which matters for something you take every day.",
        keyFindings: [
            { finding: "Fewer ectopic beats and palpitations: 93% of patients had fewer symptoms, vs 17% on placebo", source: "De Falco et al. (2012) \u2014 double-blind randomised trial, 60 patients with frequent ectopic beats", url: "https://pubmed.ncbi.nlm.nih.gov/22584491/", chip: "PubMed" },
            { finding: "45% lower odds of atrial fibrillation after heart surgery", source: "Arsenault et al. (2013), Cochrane review of 118 randomised trials, 17,364 patients", url: "https://pubmed.ncbi.nlm.nih.gov/23440790/", chip: "PubMed" },
            { finding: "22% lower risk of ischaemic heart disease per 200 mg/day of dietary magnesium", source: "Del Gobbo et al. (2013), meta-analysis of 16 cohort studies, 313,041 people", url: "https://pubmed.ncbi.nlm.nih.gov/23719551/", chip: "PubMed" },
            { finding: "50% higher risk of atrial fibrillation in people with the lowest magnesium levels", source: "Khan et al. (2013), Framingham Heart Study, 3,530 people", url: "https://pubmed.ncbi.nlm.nih.gov/23172839/", chip: "PubMed" },
            { finding: "Better blood vessel function and exercise tolerance in coronary artery disease", source: "Shechter et al. (2000), double-blind randomised trial, 50 patients", url: "https://pubmed.ncbi.nlm.nih.gov/11067788/", chip: "PubMed" },
            { finding: "Lower risk of heart failure and major cardiac events with long-term use", source: "Cheng et al. (2025), cohort study, 94,239 veterans with diabetes", url: "https://pubmed.ncbi.nlm.nih.gov/40135571/", chip: "PubMed" },
            { finding: "Lower blood pressure: 2.0 mmHg systolic and 1.8 mmHg diastolic", source: "Zhang et al. (2016) \u2014 meta-analysis of 34 double-blind randomised trials, 2,028 adults", url: "https://pubmed.ncbi.nlm.nih.gov/27402922/", chip: "PubMed" },
            { finding: "Larger blood pressure falls (4.2/2.3 mmHg) in people with insulin resistance, prediabetes or chronic disease", source: "Dibaba et al. (2017) \u2014 meta-analysis of 11 randomised trials, 543 people", url: "https://pubmed.ncbi.nlm.nih.gov/28724644/", chip: "PubMed" },
            { finding: "22% lower risk of heart failure and 10% lower risk of death from any cause per 100 mg/day of dietary magnesium", source: "Fang et al. (2016) \u2014 meta-analysis of 40 cohort studies, over 1 million people", url: "https://pubmed.ncbi.nlm.nih.gov/27927203/", chip: "PubMed" },
            { finding: "Magnesium bisglycinate was better tolerated than magnesium oxide, and better absorbed by people who absorb magnesium poorly", source: "Schuette et al. (1994) \u2014 double-blind crossover trial, 12 patients", url: "https://pubmed.ncbi.nlm.nih.gov/7815675/", chip: "PubMed" },
        ],
        evidenceLevel: "Meta-analyses, randomised trials and cohort studies"
    },
    {
        name: "Coenzyme Q10 (CoQ10)",
        role: "Cellular Energy Production",
        icon: <Battery size={20} />,
        tagline: "Powers your heart muscle at the cellular level",
        color: "#e76f51",
        why: "CoQ10 is essential for producing ATP, the energy currency your heart cells need to beat. It is also a powerful antioxidant. Heart failure patients have been shown to have significantly reduced CoQ10 levels, and supplementation consistently improves cardiac function.",
        keyFindings: [
            { finding: "Major cardiac events halved over 2 years (15% vs 26%)", source: "Mortensen et al. (2014), Q-SYMBIO double-blind randomised trial, 420 heart failure patients", url: "https://pubmed.ncbi.nlm.nih.gov/25282031/", chip: "PubMed" },
            { finding: "Cardiovascular deaths more than halved over 5 years when combined with selenium", source: "Alehagen et al. (2013), KiSel-10 double-blind randomised trial, 443 older adults", url: "https://pubmed.ncbi.nlm.nih.gov/22626835/", chip: "PubMed" },
            { finding: "3.7% average improvement in ejection fraction", source: "Fotino et al. (2013), meta-analysis of 13 randomised trials", url: "https://pubmed.ncbi.nlm.nih.gov/23221577/", chip: "PubMed" },
            { finding: "Better heart muscle function, NT-proBNP, blood pressure and walking distance", source: "Bodea et al. (2025), randomised trial, 120 heart failure patients", url: "https://pubmed.ncbi.nlm.nih.gov/40507436/", chip: "PubMed" },
            { finding: "Fewer hospital admissions for heart failure (73 vs 118 patients)", source: "Morisco et al. (1993), double-blind randomised trial, 641 heart failure patients", url: "https://pubmed.ncbi.nlm.nih.gov/8241697/", chip: "PubMed" },
            { finding: "Fewer episodes of atrial fibrillation in heart failure (6.3% vs 22.2% over 12 months)", source: "Zhao et al. (2015) \u2014 randomised trial, 102 heart failure patients", url: "https://pubmed.ncbi.nlm.nih.gov/25919281/", chip: "PubMed" },
            { finding: "31% lower risk of death and better exercise capacity in heart failure", source: "Lei & Liu (2017) \u2014 meta-analysis of 14 randomised trials, 2,149 patients", url: "https://pubmed.ncbi.nlm.nih.gov/28738783/", chip: "PubMed" },
            { finding: "Major cardiac events cut from 27% to 9%, with improved ejection fraction, in European patients", source: "Mortensen et al. (2019) \u2014 Q-SYMBIO European subgroup, double-blind randomised trial", url: "https://pubmed.ncbi.nlm.nih.gov/30835327/", chip: "PubMed" },
            { finding: "Fewer ventricular arrhythmias and less need for heart-support drugs after cardiac surgery", source: "de Frutos et al. (2015) \u2014 meta-analysis of 8 clinical trials", url: "https://pubmed.ncbi.nlm.nih.gov/25344142/", chip: "PubMed" },
        ],
        evidenceLevel: "Randomised trials and meta-analyses"
    },
    {
        name: "L-Taurine",
        role: "Cell Membrane Stability",
        icon: <Shield size={20} />,
        tagline: "Stabilises your heart\u2019s cell membranes",
        color: "#2a9d8f",
        why: "Taurine makes up about 50% of the heart\u2019s free amino acid pool. It is critical for calcium handling, membrane stabilisation, and antioxidant defence. In Japan, taurine is a standard part of heart failure treatment. Deficiency causes cardiomyopathy in animal models.",
        keyFindings: [
            { finding: "Lower blood pressure and heart rate, with better ejection fraction and heart failure class", source: "Tzang et al. (2024), meta-analysis of 20 randomised trials, 808 people", url: "https://pubmed.ncbi.nlm.nih.gov/39148075/", chip: "PubMed" },
            { finding: "85% of peripartum cardiomyopathy patients improved their heart failure class (vs 10% on placebo)", source: "Zaki et al. (2021), double-blind randomised trial, 40 ICU patients", url: "https://doi.org/10.4103/joacc.JOACC_36_20", chip: "DOI" },
            { finding: "Longer exercise time and distance in heart failure", source: "Beyranvand et al. (2011), single-blind randomised trial, 29 heart failure patients", url: "https://pubmed.ncbi.nlm.nih.gov/21334852/", chip: "PubMed" },
            { finding: "Lower blood pressure and better blood vessel function in prehypertension", source: "Sun et al. (2016), double-blind randomised trial, 120 people", url: "https://pubmed.ncbi.nlm.nih.gov/26781281/", chip: "PubMed" },
            { finding: "Improved heart failure class and signs of congestion when added to standard treatment", source: "Azuma et al. (1985) \u2014 double-blind crossover trial, 14 heart failure patients", url: "https://pubmed.ncbi.nlm.nih.gov/3888464/", chip: "PubMed" },
            { finding: "About 3 mmHg lower systolic and diastolic blood pressure", source: "Waldron et al. (2018) \u2014 meta-analysis of 7 studies, 103 people", url: "https://pubmed.ncbi.nlm.nih.gov/30006901/", chip: "PubMed" },
        ],
        evidenceLevel: "Meta-analyses and randomised trials"
    },
    {
        name: "Thiamine (Vitamin B1)",
        role: "Cardiac Energy Metabolism",
        icon: <Cpu size={20} />,
        tagline: "Fuels your heart\u2019s energy-producing pathways",
        color: "#e9c46a",
        why: "Thiamine is a cofactor for key enzymes in cardiac energy metabolism. Deficiency is remarkably common in heart failure patients (21-98%) and directly impairs the heart\u2019s ability to produce energy. Severe deficiency causes a form of heart failure known as cardiovascular beriberi.",
        keyFindings: [
            { finding: "3.3% net improvement in ejection fraction compared with placebo", source: "DiNicolantonio et al. (2013), meta-analysis of 2 double-blind randomised trials", url: "https://pubmed.ncbi.nlm.nih.gov/24357996/", chip: "PubMed" },
            { finding: "22% rise in ejection fraction in heart failure patients on long-term diuretics", source: "Shimon et al. (1995), double-blind randomised trial, 30 heart failure patients", url: "https://pubmed.ncbi.nlm.nih.gov/7733128/", chip: "PubMed" },
            { finding: "Ejection fraction 3.9% higher than placebo after 28 days", source: "Schoenenberger et al. (2012), double-blind crossover trial, 9 heart failure patients", url: "https://pubmed.ncbi.nlm.nih.gov/22057652/", chip: "PubMed" },
            { finding: "Better blood vessel function in healthy people and people with diabetes", source: "Arora et al. (2006), clinical study, 30 people", url: "https://pubmed.ncbi.nlm.nih.gov/16741654/", chip: "PubMed" },
            { finding: "Thiamine deficiency is 2.5 times more common in people with heart failure", source: "Jain et al. (2015) \u2014 systematic review and meta-analysis of 54 studies", url: "https://pubmed.ncbi.nlm.nih.gov/26497757/", chip: "PubMed" },
            { finding: "One in three hospitalised heart failure patients was thiamine deficient, vs 12% of controls", source: "Hanninen et al. (2006) \u2014 clinical study, 100 heart failure patients", url: "https://pubmed.ncbi.nlm.nih.gov/16412860/", chip: "PubMed" },
            { finding: "Thiamine deficiency in 21 of 23 heart failure patients on long-term furosemide, vs 2 of 16 controls", source: "Seligmann et al. (1991) \u2014 pilot study, 23 heart failure patients", url: "https://pubmed.ncbi.nlm.nih.gov/1867241/", chip: "PubMed" },
        ],
        evidenceLevel: "Meta-analyses, randomised trials and clinical studies"
    },
    {
        name: "Zinc",
        role: "Ion Channel Function",
        icon: <Activity size={20} />,
        tagline: "Supports the channels that control your heartbeat",
        color: "#457b9d",
        why: "Zinc modulates the sodium, calcium, and potassium ion channels essential for every heartbeat. It also influences beta-adrenergic receptors and has powerful antioxidant and membrane-stabilising properties. Low zinc is linked to arrhythmias, heart failure, and worse outcomes after heart attacks.",
        keyFindings: [
            { finding: "Zinc controls the sodium, calcium and potassium channels that set heart rhythm", source: "Kokhabi et al. (2025), review of the research", url: "https://pubmed.ncbi.nlm.nih.gov/39301907/", chip: "PubMed" },
            { finding: "Heart size and function recovered after zinc and selenium were restored", source: "Frustaci et al. (2012), clinical study, 18 cardiomyopathy patients", url: "https://pubmed.ncbi.nlm.nih.gov/22186680/", chip: "PubMed" },
            { finding: "15.7 times higher risk of heart failure admission after a heart attack with low zinc", source: "Tanita et al. (2024), cohort study, 243 heart attack patients", url: "https://pubmed.ncbi.nlm.nih.gov/38355442/", chip: "PubMed" },
            { finding: "Arrhythmias more than halved and heart recovery improved after restricted blood flow", source: "Karagulova et al. (2007), laboratory study in isolated hearts", url: "https://pubmed.ncbi.nlm.nih.gov/17322024/", chip: "PubMed" },
            { finding: "Higher zinc intake linked to better heart function in older adults", source: "Szadkowska et al. (2023), cross-sectional study, 251 older adults", url: "https://pubmed.ncbi.nlm.nih.gov/36829824/", chip: "PubMed" },
            { finding: "Lower triglycerides, cholesterol, blood sugar and markers of inflammation", source: "Nazari et al. (2023) \u2014 meta-analysis of 75 randomised trials", url: "https://pubmed.ncbi.nlm.nih.gov/37399684/", chip: "PubMed" },
            { finding: "Lower blood zinc levels in people with heart failure", source: "Yu et al. (2018) \u2014 meta-analysis of 12 reports, 1,453 people", url: "https://pubmed.ncbi.nlm.nih.gov/29682528/", chip: "PubMed" },
        ],
        evidenceLevel: "Meta-analyses, clinical studies and cohort studies"
    },
    {
        name: "Vitamin B12",
        role: "Autonomic Nerve Function",
        icon: <Network size={20} />,
        tagline: "Supports the nerves that regulate your heart rhythm",
        color: "#8338ec",
        why: "Vitamin B12 is essential for the autonomic nerves that control your heart rate and rhythm. Deficiency causes measurable changes in heart rate variability (a key marker of cardiac health) and is associated with altered ECG patterns that can predispose to arrhythmias.",
        keyFindings: [
            { finding: "B12 replacement restored normal heart rate variability in deficient patients", source: "Aytemir et al. (2000), clinical study, 32 people", url: "https://pubmed.ncbi.nlm.nih.gov/10879381/", chip: "PubMed" },
            { finding: "Better heart rate variability in older adults after 3 months of B12", source: "Sucharita et al. (2012), supplementation study, 47 older adults", url: "https://pubmed.ncbi.nlm.nih.gov/22226502/", chip: "PubMed" },
            { finding: "Higher B12 levels linked to lower risk of nerve damage affecting the heart in diabetes", source: "Hansen et al. (2017), cross-sectional study, 469 type 2 diabetes patients", url: "https://pubmed.ncbi.nlm.nih.gov/27638143/", chip: "PubMed" },
            { finding: "Low B12 linked to ECG changes that can predispose to arrhythmias", source: "Y\u0131lmaz et al. (2022), cross-sectional study, 214 healthy adults", url: "https://pubmed.ncbi.nlm.nih.gov/35485384/", chip: "PubMed" },
            { finding: "B vitamins including B12 protected heart rhythm control from air pollution", source: "Zhong et al. (2017), single-blind crossover trial, 10 healthy adults", url: "https://pubmed.ncbi.nlm.nih.gov/28367952/", chip: "PubMed" },
            { finding: "Lower heart rate variability, a sign of weaker autonomic control, in B12 deficiency", source: "S\u00f6zen et al. (1998) \u2014 clinical study, 24 people", url: "https://pubmed.ncbi.nlm.nih.gov/9722191/", chip: "PubMed" },
            { finding: "Impaired heart rate and blood pressure control on standing in B12 deficiency, similar to diabetic nerve damage", source: "Beitzke et al. (2002) \u2014 clinical study, 21 patients and 21 controls", url: "https://pubmed.ncbi.nlm.nih.gov/12036186/", chip: "PubMed" },
            { finding: "B12 deficiency was more common in young people who faint (47% vs 18%), especially those with POTS", source: "\u00d6ner et al. (2014) \u2014 case-control study, 125 patients and 50 controls", url: "https://pubmed.ncbi.nlm.nih.gov/24366986/", chip: "PubMed" },
        ],
        evidenceLevel: "Clinical studies, case-control studies and crossover trials"
    },
    {
        name: "Vitamin B6",
        role: "Vascular Health",
        icon: <HeartPulse size={20} />,
        tagline: "Supports normal homocysteine metabolism",
        color: "#f4a261",
        why: "Vitamin B6 helps the body break down homocysteine, an amino acid that at high levels is linked to damage to blood vessels. In large population studies, people with more vitamin B6 in their diet or blood had lower rates of coronary heart disease.",
        keyFindings: [
            { finding: "13% lower coronary heart disease risk for every extra 0.5 mg/day of vitamin B6", source: "Jayedi & Zargar (2019) \u2014 meta-analysis of 11 cohort studies, 369,746 people", url: "https://pubmed.ncbi.nlm.nih.gov/30431328/", chip: "PubMed" },
            { finding: "33% lower coronary heart disease risk in women with the highest vitamin B6 intake", source: "Rimm et al. (1998) \u2014 Nurses\u2019 Health Study, 80,082 women over 14 years", url: "https://pubmed.ncbi.nlm.nih.gov/9459468/", chip: "PubMed" },
            { finding: "78% lower heart attack risk in women with the highest blood levels of vitamin B6", source: "Page et al. (2009) \u2014 nested case-control study, Nurses\u2019 Health Study", url: "https://pubmed.ncbi.nlm.nih.gov/19667235/", chip: "PubMed" },
            { finding: "Low vitamin B6 levels linked to higher risk of coronary, stroke and peripheral vascular disease", source: "Robinson et al. (1998) \u2014 European COMAC case-control study, 1,550 people", url: "https://pubmed.ncbi.nlm.nih.gov/9490237/", chip: "PubMed" },
        ],
        evidenceLevel: "Meta-analysis and large cohort studies"
    },
];

/* Who the product is for. Shared by the Evidence and Product pages. */
export const audiences = [
    {
        title: 'Cardiac Patients',
        desc: 'Originally created for people living with heart disease, palpitations, arrhythmias, or heart failure. Provides targeted nutritional support alongside your medical treatment.',
    },
    {
        title: 'People with Palpitations',
        desc: 'If you notice flutters, a racing heart or skipped beats, Rhythmia provides the nutrients your heart\u2019s electrical system relies on, to support a steady, regular rhythm.',
    },
    {
        title: 'Proactive Heart Health',
        desc: 'Even without a diagnosis, supporting your heart with evidence-based nutrients is a smart long-term strategy.',
    },
]
