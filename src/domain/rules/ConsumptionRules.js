export class ConsumptionRules {
  static processHouses(buildings) {
    const houses = buildings.filter((b) => b.type === "HOUSE");
    const suppliers = buildings.filter(
      (b) => b.type === "BAKERY" || b.type === "MARKET",
    );

    let totalResidents = 0;
    let fedResidents = 0;

    for (const house of houses) {
      const spec = house.getSpec();
      const residents = spec.residents || 4;
      const needed = +(residents * spec.breadPerPersonPerTick).toFixed(2);
      totalResidents += residents;

      const provider = suppliers.find((s) => {
        const radius = s.getSpec().serviceRadius || 3;
        const dist = Math.hypot(house.x - s.x, house.y - s.y);
        return dist <= radius && (s.outputBuffer.bread || 0) >= needed;
      });

      if (provider) {
        provider.outputBuffer.bread = +(
          provider.outputBuffer.bread - needed
        ).toFixed(2);
        house.status = "OK";
        fedResidents += residents;
      } else {
        house.status = "NO_BREAD";
      }
    }

    return { totalResidents, fedResidents };
  }
}
