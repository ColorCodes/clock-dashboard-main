export function hasClockOvertimePermission(result: AuthorizeResponse): boolean {
  const permits = result.data?.permits;
  console.log("Checking permits for clock overtime permission:", permits);

  if (!permits || typeof permits !== "object") {
    return false;
  }

  const clockPermits = permits["clock"];
  if (!clockPermits || !Array.isArray(clockPermits)) {
    return false;
  }

  return clockPermits.some((permit) => {
    const { name, type, coverage } = permit;

    return (
      name === "overtime" &&
      typeof type === "string" &&
      type.includes("r") &&
      type.includes("u") &&
      coverage === "a"
    );
  });
}
