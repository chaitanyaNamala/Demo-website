//Step 1 & 2: Function to return hours of sleep for a given day
const getSleepHours = day => {
  day = day.toLowerCase();
  switch (day) {
    case 'monday':
      return 8;
    case 'tuesday':
      return 7;
    case 'wednesday':
      return 6;
    case 'thursday':
      return 8;
    case 'friday':
      return 5;
    case 'saturday':
      return 9;
    case 'sunday':
      return 7;
    default:
      return 'Invalid day';
  }
};

// Step 4 & 5: Total actual sleep hours for the week
const getActualSleepHours = () =>
  getSleepHours('monday') +
  getSleepHours('tuesday') +
  getSleepHours('wednesday') +
  getSleepHours('thursday') +
  getSleepHours('friday') +
  getSleepHours('saturday') +
  getSleepHours('sunday');

// Step 6: Ideal weekly sleep hours
const getIdealSleepHours = () => {
  const idealHours = 8; // Ideal per night
  return idealHours * 7;
};

// Step 8–10: Calculate sleep debt
const calculateSleepDebt = () => {
  const actualSleepHours = getActualSleepHours();
  const idealSleepHours = getIdealSleepHours();

  if (actualSleepHours === idealSleepHours) {
    console.log(`You got the perfect amount of sleep: ${actualSleepHours} hours this week.`);
  } else if (actualSleepHours > idealSleepHours) {
    console.log(
      `You got ${actualSleepHours - idealSleepHours} hour(s) more sleep than you needed.`
    );
  } else {
    console.log(
      `You got ${idealSleepHours - actualSleepHours} hour(s) less sleep than you needed. Get some rest!`
    );
  }
};

// Step 11: Run the program
calculateSleepDebt();

// Stretch 1: No need to call getSleepHours()
const getActualSleepHoursStretch = () => 6 + 7 + 9 + 8 + 5 + 10 + 11;

// Stretch 2: Ideal hours as a parameter
const getIdealSleepHoursStretch = idealHours => idealHours * 7;

const calculateSleepDebtStretch = () => {
  const actualSleepHours = getActualSleepHoursStretch();
  const idealSleepHours = getIdealSleepHoursStretch(8); // Pass your ideal nightly hours

  if (actualSleepHours === idealSleepHours) {
    console.log(`Perfect sleep! You got ${actualSleepHours} hours this week.`);
  } else if (actualSleepHours > idealSleepHours) {
    console.log(
      `You got ${actualSleepHours - idealSleepHours} hour(s) more sleep than you needed.`
    );
  } else {
    console.log(
      `You got ${idealSleepHours - actualSleepHours} hour(s) less sleep than you needed. Get some rest!`
    );
  }
};

// Run the stretch version
calculateSleepDebtStretch();