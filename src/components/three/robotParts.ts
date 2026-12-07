/** Parts the visitor can inspect. Labels live in the DOM (see the Projects section). */
export const robotParts = [
  { id: 'chassis', label: 'Mechanical chassis', note: 'Two-deck structure that carries every subsystem.' },
  { id: 'drive', label: 'Wheels and DC motors', note: 'Four driven wheels move the robot toward the fire.' },
  { id: 'sensors', label: 'Flame sensors', note: 'Forward-facing array that detects the flame.' },
  { id: 'controller', label: 'Microcontroller', note: 'Reads the sensors and commands motors and pump.' },
  { id: 'tank', label: 'Water tank and pump', note: 'On-board water supply feeding the nozzle.' },
  { id: 'nozzle', label: 'Multi-axis nozzle', note: 'Pan and tilt head that aims the water jet.' },
] as const

