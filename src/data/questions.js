export const questions = {
  statics: [
    {
      id: 's1',
      question: 'A beam is supported at two points and carries a 10 kN load at the center. What is the reaction force at each support?',
      options: ['5 kN', '10 kN', '20 kN', '2.5 kN'],
      correct: 0,
      explanation: 'By equilibrium, the sum of vertical reactions must equal the applied load. With symmetric loading, each support carries 10 kN / 2 = 5 kN.'
    },
    {
      id: 's2',
      question: 'In a truss, if a member has a tensile force, what does this indicate?',
      options: ['The member is being pulled apart', 'The member is being compressed', 'The member has zero force', 'The member is in shear'],
      correct: 0,
      explanation: 'Tensile force means the member is under tension (being pulled). This is opposite to compressive force.'
    },
    {
      id: 's3',
      question: 'What is the moment (torque) of a 20 N force applied 2 meters from a pivot?',
      options: ['10 N·m', '40 N·m', '20 N·m', '2 N·m'],
      correct: 1,
      explanation: 'Moment = Force × Distance = 20 N × 2 m = 40 N·m'
    },
    {
      id: 's4',
      question: 'For a body in static equilibrium, which condition must be satisfied?',
      options: ['Sum of forces = 0, Sum of moments ≠ 0', 'Sum of forces = 0, Sum of moments = 0', 'Sum of forces ≠ 0, Sum of moments = 0', 'All forces are equal'],
      correct: 1,
      explanation: 'For complete equilibrium, both the sum of forces AND the sum of moments must equal zero.'
    },
    {
      id: 's5',
      question: 'A frame has a pin support at A and a roller support at B. How many reaction components act at each support?',
      options: ['2 at A, 1 at B', '1 at A, 1 at B', '2 at A, 2 at B', '3 at A, 0 at B'],
      correct: 0,
      explanation: 'Pin supports have two reaction components (horizontal and vertical). Roller supports have one (perpendicular to the surface).'
    }
  ],

  materials: [
    {
      id: 'm1',
      question: 'Young\'s Modulus is defined as:',
      options: ['Stress × Strain', 'Stress / Strain', 'Strain / Stress', 'Force / Area'],
      correct: 1,
      explanation: 'Young\'s Modulus (E) = Stress / Strain. It represents the stiffness of a material.'
    },
    {
      id: 'm2',
      question: 'If a steel rod of 1000 mm length experiences a strain of 0.001, what is the change in length?',
      options: ['0.1 mm', '1 mm', '10 mm', '100 mm'],
      correct: 1,
      explanation: 'Change in length = Strain × Original length = 0.001 × 1000 mm = 1 mm'
    },
    {
      id: 'm3',
      question: 'What is the yield point of a material?',
      options: ['The point where the material fractures', 'The point where permanent deformation begins', 'The point of maximum stress', 'The point where elastic behavior ends'],
      correct: 1,
      explanation: 'The yield point marks the transition from elastic (reversible) to plastic (permanent) deformation.'
    },
    {
      id: 'm4',
      question: 'Poisson\'s ratio relates:',
      options: ['Stress to strain', 'Lateral strain to longitudinal strain', 'Shear stress to shear strain', 'Pressure to volume'],
      correct: 1,
      explanation: 'Poisson\'s ratio = -Lateral strain / Longitudinal strain. It describes how materials compress laterally when stretched.'
    },
    {
      id: 'm5',
      question: 'Which material typically has the highest Young\'s Modulus?',
      options: ['Wood', 'Steel', 'Aluminum', 'Rubber'],
      correct: 1,
      explanation: 'Steel has a much higher modulus than other common materials, making it stiffer and less prone to deformation.'
    }
  ],

  structures: [
    {
      id: 'st1',
      question: 'In a simply supported beam, where does maximum bending moment typically occur?',
      options: ['At the supports', 'At the center', 'Where shear force equals zero', 'Both B and C'],
      correct: 3,
      explanation: 'For symmetric loading, maximum moment occurs at the center, which is also where shear force changes sign (equals zero).'
    },
    {
      id: 'st2',
      question: 'What does a shear force diagram show?',
      options: ['The internal shear stresses along the beam', 'The deflection of the beam', 'The reactions at supports', 'The bending moment'],
      correct: 0,
      explanation: 'A shear force diagram plots the internal shear forces at each point along the beam\'s length.'
    },
    {
      id: 'st3',
      question: 'A cantilever beam is fixed at one end. Where is the maximum moment?',
      options: ['At the free end', 'At the fixed end', 'At mid-span', 'Uniform throughout'],
      correct: 1,
      explanation: 'The fixed end of a cantilever experiences the maximum moment, which is why reinforcement is concentrated there.'
    },
    {
      id: 'st4',
      question: 'What is the relationship between load, shear force, and bending moment?',
      options: ['dV/dx = w, dM/dx = V', 'dM/dx = w, dV/dx = V', 'dV/dx = M, dM/dx = w', 'They are independent'],
      correct: 0,
      explanation: 'The rate of change of shear equals the applied load w. The rate of change of moment equals the shear force V.'
    },
    {
      id: 'st5',
      question: 'Which type of failure is most critical in structural design?',
      options: ['Buckling of compression members', 'Lateral torsional buckling', 'Brittle fracture', 'All are equally critical'],
      correct: 3,
      explanation: 'The criticality of failure types depends on the specific structure and loading conditions. All must be checked.'
    }
  ],

  geotechnical: [
    {
      id: 'g1',
      question: 'What is the bearing capacity of soil?',
      options: ['The total weight of soil', 'The maximum load the soil can support', 'The void ratio of soil', 'The permeability coefficient'],
      correct: 1,
      explanation: 'Bearing capacity is the maximum pressure soil can withstand without excessive settlement or failure.'
    },
    {
      id: 'g2',
      question: 'The Unified Soil Classification System divides soils into:',
      options: ['2 groups', '3 groups', '4 groups', '5 groups'],
      correct: 2,
      explanation: 'USCS divides soils into coarse-grained (>50% retained on #200 sieve), fine-grained, and highly organic soils.'
    },
    {
      id: 'g3',
      question: 'What is settlement in foundation design?',
      options: ['The compaction of soil during construction', 'The vertical displacement of a foundation under load', 'The liquefaction of soil', 'The rise of groundwater'],
      correct: 1,
      explanation: 'Settlement is the downward movement of a structure as soil compresses under the applied loads.'
    },
    {
      id: 'g4',
      question: 'What factor most significantly affects soil permeability?',
      options: ['Grain size', 'Void ratio', 'Both equally', 'Temperature only'],
      correct: 2,
      explanation: 'Both grain size and void ratio affect permeability. Finer soils and smaller void ratios reduce permeability.'
    },
    {
      id: 'g5',
      question: 'What is the angle of repose for a soil?',
      options: ['The angle at which the slope becomes vertical', 'The maximum angle a slope can have without sliding', 'The internal friction angle', 'The angle of groundwater flow'],
      correct: 1,
      explanation: 'The angle of repose is the steepest angle at which soil can be piled without sliding due to gravity.'
    }
  ],

  hydraulics: [
    {
      id: 'h1',
      question: 'Bernoulli\'s equation states that along a streamline:',
      options: ['Pressure increases with elevation', 'The sum of pressure head, velocity head, and elevation head is constant', 'Flow rate equals velocity times cross-sectional area', 'Shear stress equals viscosity times velocity'],
      correct: 1,
      explanation: 'Bernoulli\'s equation: P/ρg + V²/2g + z = constant, which represents energy conservation in flowing fluids.'
    },
    {
      id: 'h2',
      question: 'The Manning equation is used to calculate:',
      options: ['Pressure drop in pipes', 'Flow velocity in open channels', 'Water table elevation', 'Soil permeability'],
      correct: 1,
      explanation: 'Manning\'s equation: V = (1/n)R^(2/3)S^(1/2) is standard for open channel flow calculations.'
    },
    {
      id: 'h3',
      question: 'What is the continuity equation for fluid flow?',
      options: ['Q = ρgh', 'Q = A₁V₁ = A₂V₂', 'Q = P/μ', 'Q = V/t'],
      correct: 1,
      explanation: 'The continuity equation states that flow rate (discharge) is constant along a streamline: A₁V₁ = A₂V₂.'
    },
    {
      id: 'h4',
      question: 'Head loss in pipes is primarily caused by:',
      options: ['Elevation changes', 'Pressure variations', 'Friction between fluid and pipe walls', 'Temperature changes'],
      correct: 2,
      explanation: 'Head loss is due to friction (major loss) and fittings (minor loss), calculated using Darcy-Weisbach equation.'
    },
    {
      id: 'h5',
      question: 'In open channel flow, the critical depth is where:',
      options: ['Specific energy is minimum', 'Froude number equals 1', 'Velocity is maximum', 'Both A and B'],
      correct: 3,
      explanation: 'At critical depth, specific energy is minimum and Froude number equals 1 (critical flow condition).'
    }
  ],

  construction: [
    {
      id: 'c1',
      question: 'The critical path in a project schedule is:',
      options: ['The path with the fewest activities', 'The longest path determining minimum project duration', 'The path with lowest cost', 'Any path with slack'],
      correct: 1,
      explanation: 'The critical path has zero slack and determines the minimum time to complete the project.'
    },
    {
      id: 'c2',
      question: 'What is the purpose of a contingency allowance in cost estimation?',
      options: ['To cover specific known changes', 'To account for unforeseen costs and risks', 'To pay contractors early', 'To reduce project budget'],
      correct: 1,
      explanation: 'Contingency (typically 10-20%) covers unexpected costs, changes, and risks not specifically identified.'
    },
    {
      id: 'c3',
      question: 'Earned Value Analysis (EVA) compares:',
      options: ['Actual cost vs. budgeted cost', 'Scheduled performance vs. actual performance', 'Work done vs. money spent', 'All of the above'],
      correct: 3,
      explanation: 'EVA tracks Planned Value (PV), Earned Value (EV), and Actual Cost (AC) to assess project performance.'
    },
    {
      id: 'c4',
      question: 'The most common construction contract type is:',
      options: ['Lump sum', 'Cost plus percentage', 'Time and materials', 'Unit price'],
      correct: 0,
      explanation: 'Lump sum (fixed price) is common because it clearly defines scope and price, though it has higher contractor risk.'
    },
    {
      id: 'c5',
      question: 'What does OSHA require for trenches deeper than 5 feet?',
      options: ['No special requirements', 'Sloped sides or shoring', 'Worker monitoring only', 'Daily inspections'],
      correct: 1,
      explanation: 'OSHA requires either sloped sides (≥45°) or protective systems (shoring, shields) for trenches >5 feet deep.'
    }
  ]
}
