export const topics = [
  {
    id: 'statics',
    name: 'Statics & Mechanics',
    description: 'Force equilibrium, moments, and structural analysis',
    icon: '⚖️'
  },
  {
    id: 'materials',
    name: 'Materials & Testing',
    description: 'Properties of materials and testing methods',
    icon: '🧪'
  },
  {
    id: 'structures',
    name: 'Structural Analysis',
    description: 'Beam analysis, truss analysis, and design',
    icon: '🏗️'
  },
  {
    id: 'geotechnical',
    name: 'Geotechnical Engineering',
    description: 'Soil properties, foundations, and excavation',
    icon: '⛏️'
  },
  {
    id: 'hydraulics',
    name: 'Hydraulics & Hydrology',
    description: 'Fluid mechanics and water resources',
    icon: '💧'
  },
  {
    id: 'construction',
    name: 'Construction & Management',
    description: 'Project management and construction methods',
    icon: '🏢'
  }
]

export const studyGuides = {
  statics: {
    title: 'Statics & Mechanics',
    sections: [
      {
        title: 'Equilibrium Equations',
        content: 'For a body to be in equilibrium:\n• Sum of forces in x-direction = 0\n• Sum of forces in y-direction = 0\n• Sum of moments = 0\n\nThese three equations are essential for solving statics problems.'
      },
      {
        title: 'Free Body Diagrams',
        content: 'Always start with a clear FBD showing:\n• All external forces\n• All reaction forces\n• Dimensions for moment calculations\n\nA good FBD is half the solution to any statics problem.'
      },
      {
        title: 'Method of Joints',
        content: 'For truss analysis:\n1. Find support reactions using equilibrium equations\n2. Start at a joint with only 2 unknowns\n3. Use equilibrium equations at each joint\n4. Work through connected joints\n\nThis method is tedious but systematic.'
      }
    ]
  },
  materials: {
    title: 'Materials & Testing',
    sections: [
      {
        title: 'Stress-Strain Relationship',
        content: 'Stress (σ) = Force / Area\nStrain (ε) = Change in length / Original length\nYoung\'s Modulus (E) = σ / ε\n\nThese relationships define material behavior under loading.'
      },
      {
        title: 'Types of Stress',
        content: '• Tensile Stress: Pulling apart\n• Compressive Stress: Pushing together\n• Shear Stress: Sliding motion\n\nDifferent materials respond differently to each type.'
      }
    ]
  },
  structures: {
    title: 'Structural Analysis',
    sections: [
      {
        title: 'Beam Theory',
        content: 'For beams:\n• Shear Force Diagrams show internal shear stresses\n• Bending Moment Diagrams show internal moments\n• Maximum moments occur where shear force = 0\n\nAlways check both diagrams for maximum stresses.'
      },
      {
        title: 'Deflection Methods',
        content: 'Common methods:\n• Double Integration Method\n• Moment Area Method\n• Conjugate Beam Method\n• Virtual Work Method\n\nChoose the method based on the beam complexity.'
      }
    ]
  },
  geotechnical: {
    title: 'Geotechnical Engineering',
    sections: [
      {
        title: 'Soil Classification',
        content: 'Soil properties depend on:\n• Grain size (sand, silt, clay)\n• Moisture content\n• Density and porosity\n• Permeability\n\nThese properties affect foundation design.'
      },
      {
        title: 'Foundation Design',
        content: 'Key considerations:\n• Bearing capacity\n• Settlement analysis\n• Slope stability\n• Groundwater effects\n\nUse appropriate factors of safety for each.'
      }
    ]
  },
  hydraulics: {
    title: 'Hydraulics & Hydrology',
    sections: [
      {
        title: 'Bernoulli\'s Equation',
        content: 'P/ρg + V²/2g + z = constant\n\nWhere:\n• P = pressure\n• ρ = density\n• V = velocity\n• g = gravity\n• z = elevation\n\nThis equation relates pressure, velocity, and elevation in flowing water.'
      },
      {
        title: 'Pipe Flow',
        content: 'Hagen-Poiseuille Equation:\nQ = πΔPd⁴ / 128μL\n\nWhere friction losses are significant in long pipes.\nUse Darcy-Weisbach equation for practical applications.'
      }
    ]
  },
  construction: {
    title: 'Construction & Management',
    sections: [
      {
        title: 'Project Scheduling',
        content: 'Critical Path Method (CPM):\n• Identify all tasks and dependencies\n• Calculate early and late start times\n• Determine critical path\n• Monitor and adjust as needed\n\nKeeping projects on schedule is essential.'
      },
      {
        title: 'Cost Estimation',
        content: 'Cost estimation involves:\n• Material costs\n• Labor costs\n• Equipment costs\n• Contingency allowance (10-20%)\n\nAccurate estimates are critical for project success.'
      }
    ]
  }
}
