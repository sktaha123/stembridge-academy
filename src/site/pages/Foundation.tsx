// Foundation Program (Grades 4–7). Syllabus from the Foundation brochure.
import { useState } from 'react';
import { CLASS_STEPS, WHY } from '../content';
import { Art, Cta, FlowSteps, Journey, KeyGrid, Obj, PageHero, Rows, SecHead } from '../ui';

type Month = [string, string[], string, string[]];
const SYL: Record<string, { tag: string; months: Month[] }> = {"4": {"tag": "Curiosity, concrete examples and confident number fluency.", "months": [["The Living World", ["Living and non-living things", "Parts of a plant and their functions", "Animals and their habitats", "How plants and animals depend on each other"], "Numbers and Place Value", ["Numbers up to 1,00,000", "Place value, expanded form and comparing", "Rounding off and estimation", "Roman numerals"]], ["Our Body and Health", ["Food groups and a balanced diet", "Teeth and the journey of food", "Hygiene and keeping healthy", "Safety at home and first aid"], "The Four Operations", ["Multi-digit addition and subtraction", "Multiplication by 2- and 3-digit numbers", "Long division with remainders", "Word problems using all operations"]], ["Matter Around Us", ["Solids, liquids and gases", "Properties of everyday materials", "Water and its three states", "Mixing and separating simple mixtures"], "Factors, Fractions and Decimals", ["Factors and multiples", "Equivalent and like fractions", "Adding and subtracting like fractions", "Decimals through money and measurement"]], ["Force, Light and Sound", ["Push, pull and the effects of force", "Simple machines in daily life", "Light, shadows and sources of light", "Sound, vibration and loud and soft sounds"], "Shapes and Measurement", ["Lines, angles and 2-D shapes", "Perimeter and area of squares and rectangles", "Length, mass and capacity", "Time, calendar and elapsed time"]], ["Earth and Environment", ["Air, water and the weather", "Soil, rocks and their uses", "The Sun, Earth and Moon", "Saving water, energy and resources", "Revision and term assessment"], "Data, Patterns and Revision", ["Pictographs and bar graphs", "Number and shape patterns", "Money problems and mental maths", "Revision and term assessment"]]]}, "5": {"tag": "Stronger reasoning, the first formal methods and simple scientific explanations.", "months": [["Plants and Animals", ["Seeds, germination and plant growth", "Adaptations of plants and animals", "Food chains and food webs", "Life cycles of animals"], "Large Numbers and Operations", ["Indian and international place value", "Estimation and rounding", "Order of operations (BODMAS): introduction", "Mental maths strategies"]], ["The Human Body", ["Skeletal and muscular systems", "The nervous system: an introduction", "Nutrients and a balanced diet", "Common diseases and prevention"], "Factors and Multiples", ["Divisibility rules", "Prime and composite numbers", "Prime factorization", "HCF and LCM with word problems"]], ["Matter and Its Changes", ["States of matter and change of state", "Reversible and irreversible changes", "Solutions: soluble and insoluble", "Sieving, filtration and evaporation"], "Fractions, Decimals and Percentages", ["All four operations on fractions", "Decimals: operations and conversions", "Percentages: an introduction", "Fractions in real-life problems"]], ["Force, Machines and Light", ["Force, friction and its uses", "Levers, pulleys and inclined planes", "Reflection of light: basic ideas", "Sound and how it travels"], "Geometry and Measurement", ["Measuring angles with a protractor", "Triangles and circles", "Perimeter and area of figures", "Volume of cubes and cuboids: introduction"]], ["Earth, Space and Our Planet", ["The solar system", "Phases of the Moon", "Natural disasters and safety", "Conservation and the environment", "Integrated revision and assessment"], "Data and Problem-Solving", ["Bar graphs and averages", "Patterns and simple rules", "Unitary method", "Revision and term assessment"]]]}, "6": {"tag": "Calculation skill, early algebra, basic geometry and guided scientific inquiry.", "months": [["Living Things and Cells", ["Characteristics and classification of living things", "The cell: plant and animal cells", "Components of food and food tests", "Levels of organization: cell to organism"], "Number Systems", ["Whole numbers and the number line", "Integers and their operations", "Prime factorization, HCF and LCM", "Estimation and number sense"]], ["Materials and Changes", ["Sorting materials by properties", "Separation techniques", "Physical and chemical changes", "Body movements and joints"], "Fractions, Ratio and Proportion", ["Operations on fractions and decimals", "Ratio and proportion", "Unitary method", "Word problems on ratio"]], ["Motion, Light and Electricity", ["Measurement and SI units", "Types of motion", "Light: shadows and reflection", "Electric circuits, conductors and insulators"], "Introduction to Algebra", ["Variables, constants and terms", "Forming algebraic expressions", "Simple equations", "Number patterns and rules"]], ["Magnets, Water and Air", ["Magnets and their properties", "Water cycle and conserving water", "Air around us and its composition", "Photosynthesis: an introduction"], "Basic Geometry", ["Points, lines, rays and angles", "Triangles, quadrilaterals and polygons", "Circles: radius, diameter, chord", "Symmetry and constructions"]], ["Environment and Scientific Skills", ["Habitats and adaptations", "Waste management and recycling", "Variables and fair tests", "Reading tables and graphs", "Cumulative assessment"], "Mensuration and Data", ["Perimeter and area of plane figures", "Pictographs and bar graphs", "Mean and range", "Multi-step problems and assessment"]]]}, "7": {"tag": "Algebraic thinking, proportional reasoning and structured experiments.", "months": [["Cells and Nutrition", ["Cell structure and organelles", "Nutrition in plants", "Nutrition in animals and digestion", "Microscopic observation and diagrams"], "Integers and Rational Numbers", ["Operations on integers", "Fractions and decimals: all operations", "Rational numbers on the number line", "Order of operations"]], ["Life Processes", ["Respiration in organisms", "Transport in plants and animals", "Circulatory and excretory systems", "Reproduction in plants"], "Algebra and Equations", ["Algebraic expressions and like terms", "Substitution and evaluation", "Linear equations in one variable", "Equations from word problems"]], ["Atoms and Reactions", ["Elements, compounds and mixtures", "Atoms, molecules and symbols", "Acids, bases and indicators", "Physical and chemical changes"], "Lines, Angles and Triangles", ["Complementary and supplementary angles", "Parallel lines and transversals", "Triangle properties and congruence", "Pythagoras' theorem: introduction"]], ["Motion, Heat and Light", ["Distance, displacement, speed, velocity", "Force and pressure", "Heat, temperature and transfer of heat", "Reflection, mirrors and lenses"], "Commercial Maths and Exponents", ["Percentages and percentage change", "Profit, loss and discount", "Simple interest", "Exponents and laws of exponents"]], ["Electricity and Ecosystems", ["Electric current and its effects", "Magnetism and electromagnets", "Ecosystems, forests and biodiversity", "Water, air and the environment", "Final assessment"], "Mensuration and Data Handling", ["Area of triangles, parallelograms, circles", "Mean, median and mode", "Bar graphs and basic probability", "Revision and final assessment"]]]}};


const EMPHASIS: [string, string, string][] = [
  ['4', 'Hands-on examples, curiosity-led science, fluent number skills', '#EEE9DF'],
  ['5', 'Formal arithmetic, first geometry tools, simple scientific explanations', '#E2E8F6'],
  ['6', 'Stronger calculation, introductory algebra, guided inquiry', '#E4E9EC'],
  ['7', 'Algebraic thinking, proportional reasoning, structured experiments', '#ECE7E3'],
];

const DELIVERY: [string, string][] = [
  ['Classes', '3 live classes a week per subject, 60 minutes'],
  ['Total', 'About 60 classes per subject over 5 months'],
  ['Teaching', 'Concept explanation, guided practice, independent problem-solving, doubt clearing'],
  ['Assessment', 'Diagnostic test, weekly practice, monthly test, final assessment with feedback'],
  ['Parent updates', 'Regular reports on learning, progress and where support is needed'],
];

export default function Foundation() {
  const [grade, setGrade] = useState('4');
  const d = SYL[grade];

  return (
    <>
      <PageHero
        crumb={[['Home', '/'], ['Programs', '/programs'], ['Foundation']]}
        eyebrow={<><span className="pill tag-dark" style={{ padding: '4px 10px', marginRight: 8, letterSpacing: 0, textTransform: 'none', fontSize: 11 }}>Open</span>Winter Batch 2027</>}
        title={<>Foundation<br />Program</>}
        lead="Live online Science and Maths for Grades 4–7: strong concepts, structured problem-solving and the confidence for harder school work."
        actions={[['Register now', '/checkout?program=foundation'], ['See syllabus', '#syllabus']]}
        art={<Art image="program-foundation" bg="linear-gradient(150deg,#FFE9D1,#F5D0E0 55%,#D9CFF5)" objects={[
          { name: 'pencil', style: { left: '8%', top: '10%', width: '20%' }, r: -20 },
          { name: 'globe', style: { right: '10%', top: '8%', width: '24%' } },
          { name: 'books', style: { left: '12%', bottom: '8%', width: '30%' } },
          { name: 'protractor', style: { left: '44%', top: '28%', width: '22%' } },
          { name: 'flask', style: { right: '12%', bottom: '10%', width: '18%' }, r: 8 },
        ]} />}
        stats={[['Grades 4–7', 'Own syllabus per grade'], ['2', 'Subjects: Science, Maths'], ['5', 'Months'], ['3 × 60′', 'Live classes a week, per subject'], ['~60', 'Classes per subject']]}
      />

      <section className="wrap sec">
        <div className="grid" style={{ ['--min' as string]: '320px' }}>
          {[
            { t: 'Science', d: 'Biology, Chemistry and Physics together, with observation, experiments and data.', bg: 'linear-gradient(150deg,#E4E9EC,#B9CFC3)', o: [['flask', '10%'], ['molecule', '40%'], ['atom', '70%']] },
            { t: 'Mathematics', d: 'Number sense to algebra, geometry, data handling and multi-step problems.', bg: 'linear-gradient(150deg,#E2E8F6,#DCE2EC)', o: [['pi', '12%'], ['protractor', '40%'], ['pencil', '70%']] },
          ].map((s) => (
            <div key={s.t} style={{ display: 'grid', gridTemplateColumns: 'minmax(110px,38%) 1fr', gap: 18, alignItems: 'center' }}>
              <div className="tile" aria-hidden="true" style={{ height: 130, background: s.bg }}>
                {s.o.map(([n, l], i) => <Obj key={n} name={n as 'flask'} style={{ left: l, top: i % 2 ? '34%' : '18%', width: '26%' }} delay={i * 0.4} />)}
              </div>
              <div><h2 className="h3" style={{ fontSize: 20 }}>{s.t}</h2><p className="body">{s.d}</p></div>
            </div>
          ))}
        </div>
      </section>

      <section id="syllabus" className="wrap sec" style={{ scrollMarginTop: 16 }}>
        <SecHead eyebrow="Monthly syllabus" title={`Grade ${grade}`} text={d.tag} action={
          <div className="tabs" role="tablist" aria-label="Grade">
            {['4', '5', '6', '7'].map((k) => <button key={k} role="tab" aria-selected={k === grade} onClick={() => setGrade(k)}>Grade {k}</button>)}
          </div>
        } />
        <div className="panel scroll-x" style={{ padding: '6px clamp(12px,2.4vw,24px)' }}>
          <table className="tbl syl wide">
            <thead><tr><th style={{ width: 70 }}>Month</th><th><span className="dotc" style={{ background: '#1F8A70' }} />Science</th><th><span className="dotc" style={{ background: '#2A56F5' }} />Maths</th></tr></thead>
            <tbody>
              {d.months.map((m, i) => (
                <tr key={i}>
                  <td><span className="num" style={{ background: ['#EEE9DF', '#E2E8F6', '#E4E9EC', '#ECE7E3', '#0E1B2E'][i], color: i === 4 ? '#fff' : '#0F1729' }}>{i + 1}</span></td>
                  <td data-label="Science"><strong>{m[0]}</strong><span>{m[1].join(' · ')}</span></td>
                  <td data-label="Maths"><strong>{m[2]}</strong><span>{m[3].join(' · ')}</span></td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <p className="note" style={{ marginTop: 14 }}>Supports, not replaces, the school curriculum. Depth and worksheets adapt to each student's board.</p>
      </section>

      <section className="wrap sec">
        <div className="band on-dark">
          <span className="deco-sm"><Obj name="bulb" style={{ right: 20, top: -8, width: 72 }} /></span>
          <h2 className="h2" style={{ marginBottom: 14 }}>How every class works</h2>
          <FlowSteps items={CLASS_STEPS} dark />
        </div>
      </section>

      <section className="wrap sec">
        <SecHead eyebrow="Five months at a glance" title="How progress is measured" />
        <Journey start="Diagnostic test" final="Final assessment" />
        <div style={{ height: 20 }} />
        <KeyGrid rows={DELIVERY.filter(([k]) => k !== 'Assessment')} />
      </section>

      <section className="wrap sec">
        <div>
          <h2 className="h2" style={{ fontSize: 'clamp(24px,2.6vw,32px)', marginBottom: 16 }}>Focus by grade</h2>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit,minmax(min(200px,100%),1fr))', gap: 8 }}>
            {EMPHASIS.map(([g, t, bg]) => (
              <div key={g} style={{ background: bg, borderRadius: 16, padding: '14px 16px' }}>
                <p style={{ margin: 0, fontSize: 12, fontWeight: 600, opacity: 0.6 }}>GRADE</p>
                <p style={{ margin: '0 0 6px', fontSize: 28, fontWeight: 600, letterSpacing: '-0.03em', lineHeight: 1 }}>{g}</p>
                <p style={{ margin: 0, fontSize: 13, lineHeight: 1.45 }}>{t}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="wrap sec">
        <SecHead title="Why parents choose it" />
        <Rows items={WHY.filter((w) => w[0] !== 'Four core subjects').map(([t, d]) => [t, d] as const)} icons={WHY.filter((w) => w[0] !== 'Four core subjects').map((w) => w[2])} min={300} />
      </section>

      <Cta title="Reserve a seat for the winter batch." primary={['Register now', '/checkout?program=foundation']} secondary={['Ask on WhatsApp', 'https://wa.me/918169872466']} />
    </>
  );
}
