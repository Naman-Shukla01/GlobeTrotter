import { getItineraryForTrip } from '../utils/itineraryHelper.js';

// Base rates for calculations
const BASE_DAILY_MEALS = 40; // Base $40 per day
const BASE_DAILY_STAY = 100; // Base $100 per day
const BASE_TRANSPORT_PER_STOP = 200; // Base $200 per stop (flights/trains)

/**
 * Calculates the total budget and daily breakdown for a trip
 */
export const calculateTripBudget = async (tripId) => {
  const itinerary = await getItineraryForTrip(tripId);
  
  if (!itinerary) {
    throw { status: 404, message: 'Trip not found' };
  }

  let totalActivities = 0;
  let totalMeals = 0;
  let totalStay = 0;
  let totalTransport = 0;
  let dailyBreakdown = {};

  const plannedBudget = itinerary.plannedBudget || 0;

  // Calculate base transport cost (number of stops * base transport)
  // In a real app, this would use distance or actual flight APIs
  if (itinerary.tripStops && itinerary.tripStops.length > 0) {
    totalTransport = itinerary.tripStops.length * BASE_TRANSPORT_PER_STOP;
  }

  // Iterate over stops
  itinerary.tripStops?.forEach(stop => {
    // Determine days at this stop
    let daysAtStop = 1; // Default to 1 day if dates are missing
    if (stop.startDate && stop.endDate) {
      const start = new Date(stop.startDate);
      const end = new Date(stop.endDate);
      const diffTime = Math.abs(end - start);
      daysAtStop = Math.ceil(diffTime / (1000 * 60 * 60 * 24)) + 1; // +1 to include both start and end days
    }

    const costIndex = stop.city?.costIndex || 1.0;

    // Calculate stay and meals based on days and city cost index
    const stayCost = daysAtStop * BASE_DAILY_STAY * costIndex;
    const mealsCost = daysAtStop * BASE_DAILY_MEALS * costIndex;
    
    totalStay += stayCost;
    totalMeals += mealsCost;

    // Daily breakdown for stay/meals across this stop's dates
    if (stop.startDate) {
      const currentDate = new Date(stop.startDate);
      for (let i = 0; i < daysAtStop; i++) {
        const dateStr = currentDate.toISOString().split('T')[0];
        if (!dailyBreakdown[dateStr]) dailyBreakdown[dateStr] = 0;
        
        // Spread the cost evenly per day
        dailyBreakdown[dateStr] += (BASE_DAILY_STAY * costIndex) + (BASE_DAILY_MEALS * costIndex);
        
        currentDate.setDate(currentDate.getDate() + 1);
      }
    }

    // Calculate Activities
    stop.tripActivities?.forEach(tripAct => {
      // Use customCost if defined, otherwise fallback to Activity's estimatedCost
      let actCost = tripAct.customCost !== null ? tripAct.customCost : (tripAct.activity?.estimatedCost || 0);
      totalActivities += actCost;

      // Add to daily breakdown
      if (tripAct.date) {
        if (!dailyBreakdown[tripAct.date]) dailyBreakdown[tripAct.date] = 0;
        dailyBreakdown[tripAct.date] += actCost;
      } else if (stop.startDate) {
        // If no specific date for activity, dump it on the first day of the stop
        if (!dailyBreakdown[stop.startDate]) dailyBreakdown[stop.startDate] = 0;
        dailyBreakdown[stop.startDate] += actCost;
      }
    });
  });

  const total = totalActivities + totalMeals + totalStay + totalTransport;
  
  // Calculate average per day and over budget days
  const totalDays = Object.keys(dailyBreakdown).length || 1;
  const averagePerDay = total / totalDays;
  
  const dailyBudgetTarget = plannedBudget > 0 ? (plannedBudget / totalDays) : 0;
  
  const overBudgetDays = [];
  if (dailyBudgetTarget > 0) {
    for (const [date, dailyCost] of Object.entries(dailyBreakdown)) {
      if (dailyCost > dailyBudgetTarget) {
        overBudgetDays.push(date);
      }
    }
  }

  return {
    transportation: totalTransport,
    stay: totalStay,
    activities: totalActivities,
    meals: totalMeals,
    total,
    averagePerDay,
    dailyBreakdown,
    overBudgetDays,
    plannedBudget
  };
};
