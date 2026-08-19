const globalForSimulations = global as unknown as {
  simulations: Map<string, any>
}

export const simulations =
  globalForSimulations.simulations ||
  new Map<string, any>()

if (process.env.NODE_ENV !== "production") {
  globalForSimulations.simulations = simulations
}