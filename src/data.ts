// ============================================================================
// ORDERVERIFY DATA ENGINE (VERSION 156 - SURVEY, BUILDING & ELEVATOR/FASHION)
// ============================================================================
// Page 1: Vifaa vya Upimaji wa Madini, Maji na Ardhi (Mineral, Water & Land Surveying Equipment)
// Page 2: Vifaa vya Ujenzi wa Nyumba na Maghorofa (Building & High-Rise Construction Equipment)
// Page 3: Vifaa vya Lift za Hotel Kubwa na Bidhaa za Mtoko kwa Wadada (Hotel Elevator Parts & Ladies Outing Fashion)
// Malipo: Kuanzia TZS 3,000 hadi TZS 7,000 kwa kila bidhaa
// Zero duplicate names across Orders, Live Notifications, and Comments.
// ============================================================================

import imgTotalStationSurvey from "./assets/images/p1_total_station_survey.jpg";
import imgMineralMetalDetector from "./assets/images/p1_mineral_metal_detector.jpg";
import imgXrfMineralAnalyzer from "./assets/images/p1_xrf_mineral_analyzer.jpg";
import imgRtkGnssGpsReceiver from "./assets/images/p1_rtk_gnss_gps_receiver.jpg";
import imgGroundResistivityFinder from "./assets/images/p1_ground_resistivity_finder.jpg";
import imgOpticalAutoLevel from "./assets/images/p1_optical_auto_level.jpg";
import imgBoreholeWaterDepthMeter from "./assets/images/p1_borehole_water_depth_meter.jpg";
import imgWaterPhTdsMeter from "./assets/images/p1_water_ph_tds_meter.jpg";
import imgWaterTurbidityMeter from "./assets/images/p1_water_turbidity_meter.jpg";
import imgSoilNpkMoistureTester from "./assets/images/p1_soil_npk_moisture_tester.jpg";
import imgGeologicalBruntonCompass from "./assets/images/p1_geological_brunton_compass.jpg";
import imgLaserLandRangefinder from "./assets/images/p1_laser_land_rangefinder.jpg";

import imgConcreteMixerMachine from "./assets/images/concrete_mixer_machine_1790064880449.jpg";
import imgDiamondCoreDrill from "./assets/images/diamond_core_drill_1790256465596.jpg";
import imgGreenLaserLevel from "./assets/images/green_laser_level_1790064891481.jpg";
import imgPneumaticJackhammer from "./assets/images/pneumatic_rock_drill_1790256396223.jpg";
import imgConcreteVibratorPoker from "./assets/images/concrete_vibrator_poker_1790064913250.jpg";
import imgMetalCutSaw from "./assets/images/metal_cut_saw_1789046736190.jpg";
import imgCordlessHammerDrill from "./assets/images/cordless_hammer_drill_1790064868417.jpg";
import imgCeramicTileCutter from "./assets/images/ceramic_tile_cutter_1790064902501.jpg";
import imgWeldingMachine from "./assets/images/welding_machine_1789046717800.jpg";
import imgTelescopicLadder from "./assets/images/telescopic_ladder_1790064923864.jpg";
import imgAirCompressorTank from "./assets/images/air_compressor_tank_1789028891849.jpg";
import imgStairCargoTrolley from "./assets/images/stair_cargo_trolley_1790258245929.jpg";

import imgElevatorTractionMotor from "./assets/images/p3_elevator_traction_motor.jpg";
import imgLadiesEveningClutchBag from "./assets/images/p3_ladies_evening_clutch_bag.jpg";
import imgElevatorOperatingPanel from "./assets/images/p3_elevator_operating_panel.jpg";
import imgLadiesGoldStilettoHeels from "./assets/images/p3_ladies_gold_stiletto_heels.jpg";
import imgElevatorOverspeedGovernor from "./assets/images/p3_elevator_overspeed_governor.jpg";
import imgLadiesSatinCocktailDress from "./assets/images/p3_ladies_satin_cocktail_dress.jpg";
import imgElevatorDoorOperator from "./assets/images/p3_elevator_door_operator.jpg";
import imgLadiesCrystalJewelrySet from "./assets/images/p3_ladies_crystal_jewelry_set.jpg";
import imgElevatorVvvfInverter from "./assets/images/p3_elevator_vvvf_inverter.jpg";
import imgLadiesLuxuryPerfume from "./assets/images/p3_ladies_luxury_perfume.jpg";
import imgElevatorLightCurtain from "./assets/images/p3_elevator_light_curtain.jpg";
import imgLadiesCateyeSunglasses from "./assets/images/p3_ladies_cateye_sunglasses.jpg";

import imgAmoledSmartwatch from "./assets/images/p4_amoled_smartwatch.jpg";
import imgWirelessEarbudsPro from "./assets/images/p4_wireless_earbuds_pro.jpg";
import imgBluetoothPartySpeaker from "./assets/images/p4_bluetooth_party_speaker.jpg";
import imgFastChargePowerbank from "./assets/images/p4_fast_charge_powerbank.jpg";
import imgDigitalAirFryer from "./assets/images/p4_digital_air_fryer.jpg";
import imgHighSpeedBlender from "./assets/images/p4_high_speed_blender.jpg";
import imgEspressoCoffeeMaker from "./assets/images/p4_espresso_coffee_maker.jpg";
import imgCordlessStickVacuum from "./assets/images/p4_cordless_stick_vacuum.jpg";
import imgMini4kProjector from "./assets/images/p4_mini_4k_projector.jpg";
import imgSmartphoneGimbal from "./assets/images/p4_smartphone_gimbal.jpg";
import imgGpsMiniDrone from "./assets/images/p4_gps_mini_drone.jpg";
import imgWirelessGameController from "./assets/images/p4_wireless_game_controller.jpg";
import imgRunningSneakers from "./assets/images/p4_running_sneakers.jpg";
import imgHardshellSuitcase from "./assets/images/p4_hardshell_suitcase.jpg";
import imgWaterproofLaptopBackpack from "./assets/images/p4_waterproof_laptop_backpack.jpg";
import imgChronographWristwatch from "./assets/images/p4_chronograph_wristwatch.jpg";
import imgInsulatedTumblerCup from "./assets/images/p4_insulated_tumbler_cup.jpg";
import imgPercussionMassageGun from "./assets/images/p4_percussion_massage_gun.jpg";
import imgIonicHairDryer from "./assets/images/p4_ionic_hair_dryer.jpg";
import imgLedRingLightKit from "./assets/images/p4_led_ring_light_kit.jpg";

export interface Order {
  id: number;
  name: string;
  gender: "male" | "female";
  country: string;
  flag: string;
  city: string;
  product: string;
  productValue: number;
  payout: number;
  avatar: string;
  productImage: string;
  productDescription?: string;
}

export interface LivePayout {
  id: number;
  name: string;
  rawTzsAmount: number;
  amountStr: string;
  tzsStr: string;
}

export interface CommentReply {
  id: number;
  name: string;
  text: string;
  time: string;
}

export interface CommentItem {
  id: number;
  name: string;
  location?: string;
  text: string;
  tag?: string;
  time: string;
  replies: CommentReply[];
}

export interface ProductTemplate {
  name: string;
  price: number;
  image: string;
  description: string;
}

// Rates and currency formatting
export const countryRates: Record<string, { curr: string; rate: number }> = {
  "Tanzania": { curr: "TZS", rate: 1 },
  "Kenya": { curr: "KES", rate: 0.05 },
  "Uganda": { curr: "UGX", rate: 1.45 },
  "Congo (DRC)": { curr: "FC", rate: 1.15 },
  "Rwanda": { curr: "RWF", rate: 0.5 },
  "Burundi": { curr: "BIF", rate: 1.1 },
  "South Africa": { curr: "ZAR", rate: 0.007 },
  "Nigeria": { curr: "NGN", rate: 0.55 },
  "Ghana": { curr: "GHS", rate: 0.0055 },
  "Zambia": { curr: "ZMW", rate: 0.01 },
  "Mozambique": { curr: "MZN", rate: 0.024 }
};

export const formatLocalCurrency = (tzsAmount: number, countryName: string) => {
  const config = countryRates[countryName] || { curr: "TZS", rate: 1 };
  const localAmount = tzsAmount * config.rate;
  if (["USD", "GBP", "AED", "EUR"].includes(config.curr)) {
    return `${config.curr} ${localAmount.toFixed(2)}`;
  }
  return `${config.curr} ${Math.round(localAmount).toLocaleString()}`;
};

export function extractBaseName(fullName: string): string {
  if (!fullName) return "";
  const clean = fullName.toLowerCase().replace(/[^a-z0-9]/g, " ").trim();
  return clean.split(/\s+/)[0] || "";
}

export function normalizeProductKey(productName: string): string {
  return productName.toLowerCase().replace(/[^a-z0-9]/g, "").trim();
}

// STORAGE VERSION TAG - Bumped to clear all client memory & cached orders
export const STORAGE_VERSION_TAG = "ov_v159_56_orders_random_shuffle";
const STORAGE_KEY_VERSION = "orderverify_app_version";
const STORAGE_KEY_ACTIVE_ORDERS = "orderverify_active_orders";
const STORAGE_KEY_ACTIVE_PAYOUTS = "orderverify_active_payouts";
const STORAGE_KEY_ACTIVE_COMMENTS = "orderverify_active_comments";

const memoryStorage: Record<string, string> = {};

function storageGet(key: string): string | null {
  try {
    if (typeof window !== "undefined" && window.localStorage) {
      return window.localStorage.getItem(key);
    }
  } catch (e) {}
  return memoryStorage[key] || null;
}

function storageSet(key: string, value: string): void {
  try {
    if (typeof window !== "undefined" && window.localStorage) {
      window.localStorage.setItem(key, value);
    }
  } catch (e) {}
  memoryStorage[key] = value;
}

function storageRemove(key: string): void {
  try {
    if (typeof window !== "undefined" && window.localStorage) {
      window.localStorage.removeItem(key);
    }
  } catch (e) {}
  delete memoryStorage[key];
}

// ============================================================================
// 36 MASTER VERIFIED ORDERS (12 PER PAGE, ACCURATE CATEGORIES & PRICING)
// ============================================================================

export const MASTER_EXACT_ORDERS: Order[] = [
  // --------------------------------------------------------------------------
  // UKURASA WA 1: Vifaa vya Upimaji wa Madini, Maji na Ardhi (Mineral, Water & Land Surveying Equipment) - 100k - 600k TZS
  // --------------------------------------------------------------------------
  {
    id: 1,
    name: "Baraka Mwakalinga",
    gender: "male",
    country: "Tanzania",
    flag: "🇹🇿",
    city: "Dar es Salaam",
    product: "Electronic Total Station Land Surveyor",
    productValue: 590000,
    payout: 7000,
    avatar: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=150&q=80",
    productImage: imgTotalStationSurvey
  },
  {
    id: 2,
    name: "Wycliffe Otieno",
    gender: "male",
    country: "Kenya",
    flag: "🇰🇪",
    city: "Nairobi",
    product: "Deep Underground Mineral Metal Detector",
    productValue: 520000,
    payout: 6400,
    avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150&q=80",
    productImage: imgMineralMetalDetector
  },
  {
    id: 3,
    name: "Zuhura Mwalimu",
    gender: "female",
    country: "Tanzania",
    flag: "🇹🇿",
    city: "Geita",
    product: "Handheld XRF Precious Mineral Analyzer",
    productValue: 580000,
    payout: 6900,
    avatar: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=150&q=80",
    productImage: imgXrfMineralAnalyzer
  },
  {
    id: 4,
    name: "Patrick Ssemogerere",
    gender: "male",
    country: "Uganda",
    flag: "🇺🇬",
    city: "Kampala",
    product: "RTK GNSS Dual-Frequency GPS Land Rover",
    productValue: 540000,
    payout: 6500,
    avatar: "https://images.unsplash.com/photo-1539571696357-5a69c17a67c6?w=150&q=80",
    productImage: imgRtkGnssGpsReceiver
  },
  {
    id: 5,
    name: "Amina Mwakibinga",
    gender: "female",
    country: "Tanzania",
    flag: "🇹🇿",
    city: "Mwanza",
    product: "Geophysical Groundwater Resistivity Finder",
    productValue: 490000,
    payout: 6100,
    avatar: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=150&q=80",
    productImage: imgGroundResistivityFinder
  },
  {
    id: 6,
    name: "Thabo Mokoena",
    gender: "male",
    country: "South Africa",
    flag: "🇿🇦",
    city: "Johannesburg",
    product: "Optical Auto Level Land Survey Instrument",
    productValue: 380000,
    payout: 5200,
    avatar: "https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?w=150&q=80",
    productImage: imgOpticalAutoLevel
  },
  {
    id: 7,
    name: "Emmanuel Nkurunziza",
    gender: "male",
    country: "Rwanda",
    flag: "🇷🇼",
    city: "Kigali",
    product: "300m Borehole Water Level Depth Meter Reel",
    productValue: 320000,
    payout: 4700,
    avatar: "https://images.unsplash.com/photo-1522075469751-3a6694fb2f61?w=150&q=80",
    productImage: imgBoreholeWaterDepthMeter
  },
  {
    id: 8,
    name: "Rehema Mwakisu",
    gender: "female",
    country: "Tanzania",
    flag: "🇹🇿",
    city: "Dodoma",
    product: "Digital Water Quality pH & TDS Analyzer",
    productValue: 175000,
    payout: 3400,
    avatar: "https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=150&q=80",
    productImage: imgWaterPhTdsMeter
  },
  {
    id: 9,
    name: "Chukwudi Eze",
    gender: "male",
    country: "Nigeria",
    flag: "🇳🇬",
    city: "Abuja",
    product: "Portable Water Turbidity Clarity Meter",
    productValue: 260000,
    payout: 4200,
    avatar: "https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?w=150&q=80",
    productImage: imgWaterTurbidityMeter
  },
  {
    id: 10,
    name: "Beatrice Mwangi",
    gender: "female",
    country: "Kenya",
    flag: "🇰🇪",
    city: "Kisumu",
    product: "Digital Soil Moisture & NPK Nutrient Tester",
    productValue: 145000,
    payout: 3200,
    avatar: "https://images.unsplash.com/photo-1524504388940-b1c1722653e1?w=150&q=80",
    productImage: imgSoilNpkMoistureTester
  },
  {
    id: 11,
    name: "Dieudonne Kasongo",
    gender: "male",
    country: "Congo (DRC)",
    flag: "🇨🇩",
    city: "Lubumbashi",
    product: "Geological Pocket Transit Compass Clinometer",
    productValue: 215000,
    payout: 3800,
    avatar: "https://images.unsplash.com/photo-1501196354995-cbb51c65aaea?w=150&q=80",
    productImage: imgGeologicalBruntonCompass
  },
  {
    id: 12,
    name: "Mwape Phiri",
    gender: "male",
    country: "Zambia",
    flag: "🇿🇲",
    city: "Kitwe",
    product: "Laser Land Distance & Elevation Rangefinder",
    productValue: 190000,
    payout: 3600,
    avatar: "https://images.unsplash.com/photo-1517841905240-472988babdf9?w=150&q=80",
    productImage: imgLaserLandRangefinder
  },

  // --------------------------------------------------------------------------
  // UKURASA WA 2: Vifaa vya Ujenzi wa Nyumba na Maghorofa (Building & High-Rise Construction Equipment) - 100k - 600k TZS
  // --------------------------------------------------------------------------
  {
    id: 13,
    name: "Hamisi Mwakibete",
    gender: "male",
    country: "Tanzania",
    flag: "🇹🇿",
    city: "Dar es Salaam",
    product: "Electric Concrete Mixer Machine",
    productValue: 595000,
    payout: 7000,
    avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150&q=80",
    productImage: imgConcreteMixerMachine
  },
  {
    id: 14,
    name: "Brian Kipchoge",
    gender: "male",
    country: "Kenya",
    flag: "🇰🇪",
    city: "Nairobi",
    product: "Diamond Concrete Core Drilling Rig",
    productValue: 550000,
    payout: 6600,
    avatar: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=150&q=80",
    productImage: imgDiamondCoreDrill
  },
  {
    id: 15,
    name: "Neema Mwakabungu",
    gender: "female",
    country: "Tanzania",
    flag: "🇹🇿",
    city: "Arusha",
    product: "3D Green Beam Construction Laser Level",
    productValue: 245000,
    payout: 4100,
    avatar: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=150&q=80",
    productImage: imgGreenLaserLevel
  },
  {
    id: 16,
    name: "Samuel Okello",
    gender: "male",
    country: "Uganda",
    flag: "🇺🇬",
    city: "Entebbe",
    product: "Pneumatic Concrete Breaker Jackhammer",
    productValue: 515000,
    payout: 6300,
    avatar: "https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?w=150&q=80",
    productImage: imgPneumaticJackhammer
  },
  {
    id: 17,
    name: "Innocent Uwimana",
    gender: "male",
    country: "Rwanda",
    flag: "🇷🇼",
    city: "Kigali",
    product: "Electric Concrete Vibrator Poker",
    productValue: 285000,
    payout: 4400,
    avatar: "https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?w=150&q=80",
    productImage: imgConcreteVibratorPoker
  },
  {
    id: 18,
    name: "Rashidi Mwakasungula",
    gender: "male",
    country: "Tanzania",
    flag: "🇹🇿",
    city: "Mwanza",
    product: "Industrial Rebar & Steel Cut-Off Saw",
    productValue: 345000,
    payout: 4900,
    avatar: "https://images.unsplash.com/photo-1522075469751-3a6694fb2f61?w=150&q=80",
    productImage: imgMetalCutSaw
  },
  {
    id: 19,
    name: "Bongani Khumalo",
    gender: "male",
    country: "South Africa",
    flag: "🇿🇦",
    city: "Durban",
    product: "Cordless Rotary Hammer Drill Kit",
    productValue: 395000,
    payout: 5300,
    avatar: "https://images.unsplash.com/photo-1501196354995-cbb51c65aaea?w=150&q=80",
    productImage: imgCordlessHammerDrill
  },
  {
    id: 20,
    name: "Asha Mwakilasa",
    gender: "female",
    country: "Tanzania",
    flag: "🇹🇿",
    city: "Dodoma",
    product: "Heavy-Duty Manual Ceramic Tile Cutter",
    productValue: 160000,
    payout: 3300,
    avatar: "https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=150&q=80",
    productImage: imgCeramicTileCutter
  },
  {
    id: 21,
    name: "Chanda Mulenga",
    gender: "male",
    country: "Zambia",
    flag: "🇿🇲",
    city: "Lusaka",
    product: "Digital Inverter Arc Welding Machine",
    productValue: 315000,
    payout: 4600,
    avatar: "https://images.unsplash.com/photo-1539571696357-5a69c17a67c6?w=150&q=80",
    productImage: imgWeldingMachine
  },
  {
    id: 22,
    name: "Esther Wambui",
    gender: "female",
    country: "Kenya",
    flag: "🇰🇪",
    city: "Mombasa",
    product: "Multi-Purpose Aluminum Extension Ladder",
    productValue: 225000,
    payout: 3900,
    avatar: "https://images.unsplash.com/photo-1517841905240-472988babdf9?w=150&q=80",
    productImage: imgTelescopicLadder
  },
  {
    id: 23,
    name: "Oluwaseun Adeyemi",
    gender: "male",
    country: "Nigeria",
    flag: "🇳🇬",
    city: "Lagos",
    product: "Heavy-Duty Building Air Compressor",
    productValue: 455000,
    payout: 5800,
    avatar: "https://images.unsplash.com/photo-1524504388940-b1c1722653e1?w=150&q=80",
    productImage: imgAirCompressorTank
  },
  {
    id: 24,
    name: "Joaquim Chissano",
    gender: "male",
    country: "Mozambique",
    flag: "🇲🇿",
    city: "Maputo",
    product: "Stair-Climbing Building Material Trolley",
    productValue: 135000,
    payout: 3100,
    avatar: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=150&q=80",
    productImage: imgStairCargoTrolley
  },

  // --------------------------------------------------------------------------
  // UKURASA WA 3: Vifaa vya Lift za Hotel Kubwa & Bidhaa za Mtoko kwa Wadada (Hotel Elevator Parts & Ladies Outing Fashion) - 100k - 600k TZS
  // --------------------------------------------------------------------------
  {
    id: 25,
    name: "Bakari Mwakafwila",
    gender: "male",
    country: "Tanzania",
    flag: "🇹🇿",
    city: "Dar es Salaam",
    product: "Hotel Elevator Gearless Traction Hoist Motor",
    productValue: 590000,
    payout: 7000,
    avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150&q=80",
    productImage: imgElevatorTractionMotor
  },
  {
    id: 26,
    name: "Zainabu Mwakipesa",
    gender: "female",
    country: "Tanzania",
    flag: "🇹🇿",
    city: "Zanzibar",
    product: "Quilted Leather Evening Clutch Handbag",
    productValue: 280000,
    payout: 4300,
    avatar: "https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=150&q=80",
    productImage: imgLadiesEveningClutchBag
  },
  {
    id: 27,
    name: "Kwame Boateng",
    gender: "male",
    country: "Ghana",
    flag: "🇬🇭",
    city: "Accra",
    product: "Stainless Hotel Elevator Operating Panel",
    productValue: 470000,
    payout: 5900,
    avatar: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=150&q=80",
    productImage: imgElevatorOperatingPanel
  },
  {
    id: 28,
    name: "Linet Muthoni",
    gender: "female",
    country: "Kenya",
    flag: "🇰🇪",
    city: "Nairobi",
    product: "Metallic Gold Stiletto Evening Heel Sandals",
    productValue: 195000,
    payout: 3600,
    avatar: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=150&q=80",
    productImage: imgLadiesGoldStilettoHeels
  },
  {
    id: 29,
    name: "Fabrice Niyonkuru",
    gender: "male",
    country: "Burundi",
    flag: "🇧🇮",
    city: "Bujumbura",
    product: "Hotel Elevator Overspeed Governor Pulley",
    productValue: 530000,
    payout: 6400,
    avatar: "https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?w=150&q=80",
    productImage: imgElevatorOverspeedGovernor
  },
  {
    id: 30,
    name: "Naledi Dlamini",
    gender: "female",
    country: "South Africa",
    flag: "🇿🇦",
    city: "Cape Town",
    product: "Emerald Silk Satin Evening Cocktail Gown",
    productValue: 360000,
    payout: 5000,
    avatar: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=150&q=80",
    productImage: imgLadiesSatinCocktailDress
  },
  {
    id: 31,
    name: "Musa Mwakibasi",
    gender: "male",
    country: "Tanzania",
    flag: "🇹🇿",
    city: "Arusha",
    product: "Automatic Elevator Sliding Door Operator",
    productValue: 560000,
    payout: 6700,
    avatar: "https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?w=150&q=80",
    productImage: imgElevatorDoorOperator
  },
  {
    id: 32,
    name: "Chioma Nwosu",
    gender: "female",
    country: "Nigeria",
    flag: "🇳🇬",
    city: "Lagos",
    product: "Gold Crystal Necklace & Earrings Evening Set",
    productValue: 240000,
    payout: 4000,
    avatar: "https://images.unsplash.com/photo-1524504388940-b1c1722653e1?w=150&q=80",
    productImage: imgLadiesCrystalJewelrySet
  },
  {
    id: 33,
    name: "Robert Kiggundu",
    gender: "male",
    country: "Uganda",
    flag: "🇺🇬",
    city: "Kampala",
    product: "Elevator VVVF Frequency Inverter Controller",
    productValue: 510000,
    payout: 6200,
    avatar: "https://images.unsplash.com/photo-1522075469751-3a6694fb2f61?w=150&q=80",
    productImage: imgElevatorVvvfInverter
  },
  {
    id: 34,
    name: "Mwanajuma Mwakijungu",
    gender: "female",
    country: "Tanzania",
    flag: "🇹🇿",
    city: "Tanga",
    product: "Luxury Crystal Eau de Parfum Women's Perfume",
    productValue: 185000,
    payout: 3500,
    avatar: "https://images.unsplash.com/photo-1517841905240-472988babdf9?w=150&q=80",
    productImage: imgLadiesLuxuryPerfume
  },
  {
    id: 35,
    name: "Serge Mbuyi",
    gender: "male",
    country: "Congo (DRC)",
    flag: "🇨🇩",
    city: "Kinshasa",
    product: "Elevator Infrared Light Curtain Safety Sensor",
    productValue: 330000,
    payout: 4800,
    avatar: "https://images.unsplash.com/photo-1501196354995-cbb51c65aaea?w=150&q=80",
    productImage: imgElevatorLightCurtain
  },
  {
    id: 36,
    name: "Clarisse Uwase",
    gender: "female",
    country: "Rwanda",
    flag: "🇷🇼",
    city: "Kigali",
    product: "Designer Black & Gold Cat-Eye Sunglasses",
    productValue: 130000,
    payout: 3000,
    avatar: "https://images.unsplash.com/photo-1539571696357-5a69c17a67c6?w=150&q=80",
    productImage: imgLadiesCateyeSunglasses
  },

  // --------------------------------------------------------------------------
  // BIDHAA 20 ZINAZOPENDWA SANA NA WATU WENGI KWA SASA (Trending Popular Products) - 100k - 600k TZS
  // --------------------------------------------------------------------------
  {
    id: 37,
    name: "Juma Mwakalindile",
    gender: "male",
    country: "Tanzania",
    flag: "🇹🇿",
    city: "Dar es Salaam",
    product: "Smart Fitness AMOLED Watch Pro",
    productValue: 265000,
    payout: 4300,
    avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150&q=80",
    productImage: imgAmoledSmartwatch
  },
  {
    id: 38,
    name: "Mercy Wanjiku",
    gender: "female",
    country: "Kenya",
    flag: "🇰🇪",
    city: "Nairobi",
    product: "Wireless Noise-Canceling Earbuds Pro",
    productValue: 185000,
    payout: 3600,
    avatar: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=150&q=80",
    productImage: imgWirelessEarbudsPro
  },
  {
    id: 39,
    name: "Kagiso Motsepe",
    gender: "male",
    country: "South Africa",
    flag: "🇿🇦",
    city: "Pretoria",
    product: "Portable Waterproof Bluetooth Party Speaker",
    productValue: 230000,
    payout: 4000,
    avatar: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=150&q=80",
    productImage: imgBluetoothPartySpeaker
  },
  {
    id: 40,
    name: "Salma Mwakililo",
    gender: "female",
    country: "Tanzania",
    flag: "🇹🇿",
    city: "Dodoma",
    product: "Fast-Charge 30000mAh Digital Power Bank",
    productValue: 125000,
    payout: 3100,
    avatar: "https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=150&q=80",
    productImage: imgFastChargePowerbank
  },
  {
    id: 41,
    name: "Tunde Balogun",
    gender: "male",
    country: "Nigeria",
    flag: "🇳🇬",
    city: "Lagos",
    product: "Digital Touch 6L Stainless Air Fryer",
    productValue: 340000,
    payout: 4900,
    avatar: "https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?w=150&q=80",
    productImage: imgDigitalAirFryer
  },
  {
    id: 42,
    name: "Brenda Namukasa",
    gender: "female",
    country: "Uganda",
    flag: "🇺🇬",
    city: "Kampala",
    product: "Heavy-Duty High-Speed Kitchen Blender",
    productValue: 210000,
    payout: 3800,
    avatar: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=150&q=80",
    productImage: imgHighSpeedBlender
  },
  {
    id: 43,
    name: "Abena Mensah",
    gender: "female",
    country: "Ghana",
    flag: "🇬🇭",
    city: "Kumasi",
    product: "Automatic Espresso & Cappuccino Coffee Maker",
    productValue: 545000,
    payout: 6600,
    avatar: "https://images.unsplash.com/photo-1524504388940-b1c1722653e1?w=150&q=80",
    productImage: imgEspressoCoffeeMaker
  },
  {
    id: 44,
    name: "Kelvin Mwakifuna",
    gender: "male",
    country: "Tanzania",
    flag: "🇹🇿",
    city: "Arusha",
    product: "Cordless Cyclonic Stick Vacuum Cleaner",
    productValue: 460000,
    payout: 5800,
    avatar: "https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?w=150&q=80",
    productImage: imgCordlessStickVacuum
  },
  {
    id: 45,
    name: "Jean-Paul Habimana",
    gender: "male",
    country: "Rwanda",
    flag: "🇷🇼",
    city: "Kigali",
    product: "Mini 4K Portable Smart Cinema Projector",
    productValue: 485000,
    payout: 6100,
    avatar: "https://images.unsplash.com/photo-1522075469751-3a6694fb2f61?w=150&q=80",
    productImage: imgMini4kProjector
  },
  {
    id: 46,
    name: "Mutale Banda",
    gender: "male",
    country: "Zambia",
    flag: "🇿🇲",
    city: "Ndola",
    product: "3-Axis Smartphone Camera Gimbal Stabilizer",
    productValue: 310000,
    payout: 4600,
    avatar: "https://images.unsplash.com/photo-1501196354995-cbb51c65aaea?w=150&q=80",
    productImage: imgSmartphoneGimbal
  },
  {
    id: 47,
    name: "Cedric Kalala",
    gender: "male",
    country: "Congo (DRC)",
    flag: "🇨🇩",
    city: "Kinshasa",
    product: "Foldable HD Dual-Camera GPS Mini Drone",
    productValue: 570000,
    payout: 6800,
    avatar: "https://images.unsplash.com/photo-1539571696357-5a69c17a67c6?w=150&q=80",
    productImage: imgGpsMiniDrone
  },
  {
    id: 48,
    name: "Dennis Mutua",
    gender: "male",
    country: "Kenya",
    flag: "🇰🇪",
    city: "Nakuru",
    product: "Pro Gaming Wireless Console Controller",
    productValue: 195000,
    payout: 3700,
    avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150&q=80",
    productImage: imgWirelessGameController
  },
  {
    id: 49,
    name: "Sipho Ndlovu",
    gender: "male",
    country: "South Africa",
    flag: "🇿🇦",
    city: "Cape Town",
    product: "Limited Edition Cushioned Running Sneakers",
    productValue: 290000,
    payout: 4500,
    avatar: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=150&q=80",
    productImage: imgRunningSneakers
  },
  {
    id: 50,
    name: "Halima Mwakajila",
    gender: "female",
    country: "Tanzania",
    flag: "🇹🇿",
    city: "Mwanza",
    product: "Hardshell Spinner Carry-On Travel Suitcase",
    productValue: 375000,
    payout: 5200,
    avatar: "https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=150&q=80",
    productImage: imgHardshellSuitcase
  },
  {
    id: 51,
    name: "Mateus Mondlane",
    gender: "male",
    country: "Mozambique",
    flag: "🇲🇿",
    city: "Beira",
    product: "Anti-Theft USB Waterproof Laptop Backpack",
    productValue: 155000,
    payout: 3300,
    avatar: "https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?w=150&q=80",
    productImage: imgWaterproofLaptopBackpack
  },
  {
    id: 52,
    name: "Ngozi Okonkwo",
    gender: "female",
    country: "Nigeria",
    flag: "🇳🇬",
    city: "Abuja",
    product: "Classic Stainless Steel Chronograph Wristwatch",
    productValue: 420000,
    payout: 5500,
    avatar: "https://images.unsplash.com/photo-1517841905240-472988babdf9?w=150&q=80",
    productImage: imgChronographWristwatch
  },
  {
    id: 53,
    name: "Chantal Ndayishimiye",
    gender: "female",
    country: "Burundi",
    flag: "🇧🇮",
    city: "Gitega",
    product: "Insulated Stainless Steel Tumbler Cup 40oz",
    productValue: 110000,
    payout: 3000,
    avatar: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=150&q=80",
    productImage: imgInsulatedTumblerCup
  },
  {
    id: 54,
    name: "Derrick Lubega",
    gender: "male",
    country: "Uganda",
    flag: "🇺🇬",
    city: "Jinja",
    product: "Deep Tissue Percussion Massage Gun Pro",
    productValue: 250000,
    payout: 4200,
    avatar: "https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?w=150&q=80",
    productImage: imgPercussionMassageGun
  },
  {
    id: 55,
    name: "Latifa Mwakasege",
    gender: "female",
    country: "Tanzania",
    flag: "🇹🇿",
    city: "Zanzibar",
    product: "High-Speed Ionic Supersonic Hair Dryer",
    productValue: 390000,
    payout: 5300,
    avatar: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=150&q=80",
    productImage: imgIonicHairDryer
  },
  {
    id: 56,
    name: "Yaw Osei",
    gender: "male",
    country: "Ghana",
    flag: "🇬🇭",
    city: "Accra",
    product: "Studio LED Ring Light & Tripod Kit",
    productValue: 165000,
    payout: 3400,
    avatar: "https://images.unsplash.com/photo-1522075469751-3a6694fb2f61?w=150&q=80",
    productImage: imgLedRingLightKit
  }
];

// ============================================================================
// BRAND NEW AUTHENTIC SWAHILI COMMENTS (40+ RICH EMOTIONAL ITEMS WITH EMOJIS)
// ============================================================================

export interface CommentTemplateDef {
  name: string;
  text: string;
  time: string;
  replies: { name: string; text: string; time: string }[];
}

export const rawSwahiliCommentsData: CommentTemplateDef[] = [
  {
    name: "Mariam Kihwele",
    text: "Wallahi sikutarajia kama nitapokea pesa haraka hivi, nimeomba kutoa saa nne asubuhi na meseji ya M-Pesa imeingia sasa hivi 😭🙏",
    time: "Dakika 1 iliyopita",
    replies: [
      { name: "Erick Mwandu", text: "Hongera sana dada, hata mimi jana nilitoa bila usumbufu wowote.", time: "Sasa hivi" }
    ]
  },
  {
    name: "Shabani Lugendo",
    text: "Hii kitu ni uhakika 100% hakuna cha kuumiza kichwa",
    time: "Dakika 3 zilizopita",
    replies: []
  },
  {
    name: "Vumilia Nchimbi",
    text: "Yaani nimeweza kulipa kodi ya chumba changu mwezi huu kupitia kamisheni za kuthibitisha order tu. Mungu awabariki sana OrderVerify ❤️🙌",
    time: "Dakika 5 zilizopita",
    replies: []
  },
  {
    name: "Fadhili Kanyama",
    text: "Kazi safi sana, ukiwa na bando lako tu unatengeneza pesa ukiwa nyumbani.",
    time: "Dakika 7 zilizopita",
    replies: []
  },
  {
    name: "Saumu Bwire",
    text: "Mwanzoni niliona kama hadithi za mtandaoni ila nilipojaribu mwenyewe nimebaki mdomo wazi, Tigo Pesa imesoma laki na themanini leo 🔥💸",
    time: "Dakika 10 zilizopita",
    replies: [
      { name: "Gideon Maganga", text: "Kabisa dada, uoga wetu ndio unatuchelewesha kupata maendeleo 👏", time: "Dakika 6 zilizopita" }
    ]
  },
  {
    name: "Ismail Mpangala",
    text: "Huduma nzuri na malipo yanaenda kwa wakati",
    time: "Dakika 14 zilizopita",
    replies: []
  },
  {
    name: "Sikudhani Ngonyani",
    text: "Nimefurahi sana kuona malipo yanaingia bila longolongo. Hii website imeniokoa sana kipindi hiki cha majukumu mengi ya familia 🥰",
    time: "Dakika 18 zilizopita",
    replies: []
  },
  {
    name: "Benson Kasebele",
    text: "Kila nikiingia kuthibitisha order napata nguvu mpya maana matokeo yake yanaonekana wazi kwenye simu yangu 📱💰",
    time: "Dakika 21 zilizopita",
    replies: []
  },
  {
    name: "Mwanaidi Lukinja",
    text: "Airtel Money imeingia chap bila kuchelewa, asanteni sana",
    time: "Dakika 25 zilizopita",
    replies: []
  },
  {
    name: "Tumsifu Mlowezi",
    text: "Nilianza kwa kuthibitisha order chache tu za majaribio, leo hii imekuwa sehemu yangu kubwa ya kuingiza kipato cha kila siku. Nawapongeza sana waanzilishi wa mfumo huu 🙏✨",
    time: "Dakika 30 zilizopita",
    replies: []
  },
  {
    name: "Farida Nditi",
    text: "Uhakika mtupu jamani msisite kujiunga 👌",
    time: "Dakika 34 zilizopita",
    replies: []
  },
  {
    name: "Nuhu Kalenga",
    text: "Nimetoka kununua mahitaji ya watoto wa shule kwa hela niliyoitoa hapa jana jioni. Sina cha kuwalipa zaidi ya kuwaombea heri",
    time: "Dakika 39 zilizopita",
    replies: []
  },
  {
    name: "Happiness Rwegasira",
    text: "Simu yangu sasa hivi imekuwa ofisi kamili, kila saa napiga kazi na salio linasoma vizuri 😍💵",
    time: "Dakika 44 zilizopita",
    replies: [
      { name: "Stanley Byabato", text: "Safi sana, tuendelee kuchangamkia fursa hii.", time: "Dakika 29 zilizopita" }
    ]
  },
  {
    name: "Rajabu Mponda",
    text: "Hapa ni kazi na malipo tu hakuna blabla",
    time: "Dakika 48 zilizopita",
    replies: []
  },
  {
    name: "Mwanahamisi Kibao",
    text: "Nilikuwa nimeshakata tamaa na kazi za online kutokana na matapeli wengi, lakini OrderVerify imenifuta machozi. Pesa inaingia kweli jamani 😭❤️",
    time: "Dakika 53 zilizopita",
    replies: []
  },
  {
    name: "Cyprian Tibaijuka",
    text: "Kamisheni za order ni nzuri sana, ukithibitisha order zako kwa umakini unapata faida kubwa kwa muda mfupi 📈💪",
    time: "Dakika 58 zilizopita",
    replies: []
  },
  {
    name: "Rukia Mzighani",
    text: "Asanteni sana kwa uaminifu wenu, nimepokea elfu tisini na tano muda si mrefu",
    time: "Saa 1 lililopita",
    replies: []
  },
  {
    name: "Deogratius Kanyigo",
    text: "Mfumo uko fasta sana haukwami kwami 🚀",
    time: "Saa 1 lililopita",
    replies: []
  },
  {
    name: "Hidaya Mwinuka",
    text: "Leo ni siku yangu ya nne tangu nianze na tayari nimeshatoa mara mbili kwa HaloPesa. Kweli penye nia pana njia 🙌🎉",
    time: "Saa 2 zilizopita",
    replies: [
      { name: "Waziri Mbena", text: "Hongera sana Hidaya, hapa ni mwendo wa kuingiza faida tu.", time: "Saa 1 lililopita" }
    ]
  },
  {
    name: "Mudathir Kaseja",
    text: "Kazi rahisi inayoeleweka hata kama huna ujuzi mkubwa wa simu.",
    time: "Saa 2 zilizopita",
    replies: []
  },
  {
    name: "Ashura Mbembati",
    text: "Nimepata mtaji wa kuongeza bidhaa kwenye genge langu kutokana na faida nilizokusanya wiki hii. Asante Mungu 🙏❤️",
    time: "Saa 3 zilizopita",
    replies: []
  },
  {
    name: "Sylvester Kapinga",
    text: "Safi sana OrderVerify, malipo yangu yamefika salama",
    time: "Saa 3 zilizopita",
    replies: []
  },
  {
    name: "Bahati Nditu",
    text: "Mimi nilijiunga baada ya kuona mdogo wangu analipwa kila wiki, sasa hivi na mimi nimekuwa shahidi wa huu ukweli 💯🔥",
    time: "Saa 4 zilizopita",
    replies: []
  },
  {
    name: "Twalib Msangi",
    text: "Hakuna kucheleweshwa, ukiomba kutoa pesa inashughulikiwa haraka sana.",
    time: "Saa 4 zilizopita",
    replies: []
  },
  {
    name: "Khairat Mzamil",
    text: "Najivunia sana kuijua hii website mapema, imenipunguzia stress za kukosa hela ya matumizi madogo madogo 💃✨",
    time: "Saa 5 zilizopita",
    replies: []
  },
  {
    name: "Japhet Komba",
    text: "Mambo ni mazuri huku, mwenye macho haambiwi tazama 💰",
    time: "Saa 5 zilizopita",
    replies: []
  },
  {
    name: "Sifa Lusinde",
    text: "Hata ukiwa safarini au umepumzika nyumbani bado unaweza kuthibitisha order na kuingiza kamisheni yako safi kabisa.",
    time: "Saa 6 zilizopita",
    replies: []
  },
  {
    name: "Abdulmalik Chande",
    text: "Nimehakiki order zangu za leo na nimeshatoa faida yangu tayari 📲✅",
    time: "Saa 6 zilizopita",
    replies: []
  },
  {
    name: "Veronica Mwageni",
    text: "Jamani msiogope kujaribu, mimi nilianza kwa mashaka mengi lakini sasa hivi nashukuru siku niliyoamua kuanza 🙏😭",
    time: "Saa 7 zilizopita",
    replies: [
      { name: "Issa Ndembo", text: "Kweli kabisa Veronica, hatua ya kwanza ndio muhimu zaidi.", time: "Saa 6 zilizopita" }
    ]
  },
  {
    name: "Khamis Basso",
    text: "Uaminifu wao uko juu sana",
    time: "Saa 7 zilizopita",
    replies: []
  },
  {
    name: "Tatu Ngalawa",
    text: "Nimetumiwa pesa yangu kwenye M-Pesa ndani ya muda mfupi tu. Nimefurahi mpaka nimeruka juu kwa furaha 🥳❤️",
    time: "Saa 8 zilizopita",
    replies: []
  },
  {
    name: "Goodluck Mayanja",
    text: "Hii fursa imekuja wakati muafaka sana kwangu, kila siku naona ongezeko kwenye akaunti yangu.",
    time: "Saa 8 zilizopita",
    replies: []
  },
  {
    name: "Swaumu Kambi",
    text: "Asanteni wasimamizi wa mfumo, mko vizuri sana 👏",
    time: "Saa 9 zilizopita",
    replies: []
  },
  {
    name: "Boniface Mapigano",
    text: "Kwa vijana wenzangu mnaolalamika hakuna kazi, ingieni hapa mthibitishe order muone jinsi simu zenu zinavyoweza kuwalipa 🔥💪",
    time: "Saa 9 zilizopita",
    replies: []
  },
  {
    name: "Husna Kidevu",
    text: "Pesa inaingia kweli bila chenga",
    time: "Saa 10 zilizopita",
    replies: []
  },
  {
    name: "Ezekiel Lwanyantika",
    text: "Nimependa jinsi kila order inavyoonyesha wazi kamisheni yake kabla hata hujaithibitisha. Uwazi mkubwa sana.",
    time: "Saa 10 zilizopita",
    replies: []
  },
  {
    name: "Mwajuma Sefu",
    text: "Leo nimefanikiwa kutoa laki mbili kamili, namshukuru Mungu kwa kunionyesha njia hii ya halali 🙏💸",
    time: "Saa 11 zilizopita",
    replies: []
  },
  {
    name: "Clarence Mziwanda",
    text: "Kazi inaenda vizuri, muhimu kufuata maelekezo tu",
    time: "Saa 11 zilizopita",
    replies: []
  },
  {
    name: "Jamila Kidunda",
    text: "Familia yangu inafurahia matunda ya OrderVerify kila wiki. Mbarikiwe sana kwa kuanzisha huduma hii 🥰🌸",
    time: "Saa 12 zilizopita",
    replies: []
  },
  {
    name: "Felix Mwakitwange",
    text: "Malipo ni ya uhakika asilimia mia moja 💯",
    time: "Saa 13 zilizopita",
    replies: []
  },
  {
    name: "Habiba Mjema",
    text: "Nilipoona jirani yangu amenunua friji mpya kutokana na kazi hii ndipo nilipoamini. Sasa na mimi nimeshaanza kuona faida yake.",
    time: "Saa 14 zilizopita",
    replies: []
  },
  {
    name: "Yohana Ndugai",
    text: "Hongereni sana kwa huduma bora na ya haraka ⚡",
    time: "Saa 15 zilizopita",
    replies: []
  },
  {
    name: "Chiku Mlawa",
    text: "Kila asubuhi kabla sijaenda kwenye mihangaiko yangu napitia kuthibitisha order zangu kwanza. Inalipa sana jamani ❤️📲",
    time: "Saa 16 zilizopita",
    replies: []
  },
  {
    name: "Abubakar Kilonzo",
    text: "Tigo Pesa imesoma salama kabisa, sina shaka tena na huu mtandao.",
    time: "Saa 17 zilizopita",
    replies: []
  },
  {
    name: "Consolata Nyoni",
    text: "Mungu azidi kuwapa nguvu viongozi wa OrderVerify, mmetutoa kimasomaso wengi tulioamini fursa hii 🙏✨",
    time: "Saa 18 zilizopita",
    replies: []
  }
];

export const rawSwahiliComments = rawSwahiliCommentsData.map(c => ({
  text: c.text,
  replies: c.replies
}));

export function buildCompliantComments(): CommentItem[] {
  return rawSwahiliCommentsData.map((item, idx) => ({
    id: 1000 + idx,
    name: item.name,
    text: item.text,
    time: item.time,
    replies: item.replies.map((r, rIdx) => ({
      id: (1000 + idx) * 10 + rIdx,
      name: r.name,
      text: r.text,
      time: r.time
    }))
  }));
}

// ============================================================================
// BRAND NEW LIVE PAYOUT NOTIFICATIONS (68 COMPLETELY DISTINCT MEMBERS)
// ============================================================================

export const RAW_LIVE_PAYOUT_MEMBERS: { name: string; amount: number }[] = [
  { name: "Amiri Katimba", amount: 26500 },
  { name: "Blandina Nkomola", amount: 41000 },
  { name: "Cassian Mvela", amount: 18500 },
  { name: "Devotha Haule", amount: 52000 },
  { name: "Edson Ruhinda", amount: 34500 },
  { name: "Fauzia Mkopi", amount: 47500 },
  { name: "Germanus Gama", amount: 23000 },
  { name: "Hadija Matimbwa", amount: 58000 },
  { name: "Ibrahimu Soka", amount: 31000 },
  { name: "Janeth Kihongo", amount: 44500 },
  { name: "Khalfan Mpenda", amount: 19500 },
  { name: "Lightness Rwiza", amount: 53000 },
  { name: "Mussa Chilunda", amount: 28500 },
  { name: "Nuru Kabela", amount: 39000 },
  { name: "Ombeni Luvanda", amount: 49500 },
  { name: "Penina Mrosso", amount: 21500 },
  { name: "Qassim Mbaruku", amount: 37000 },
  { name: "Restituta Mhaiki", amount: 55000 },
  { name: "Sadiki Msemo", amount: 24000 },
  { name: "Tabitha Rugambwa", amount: 46000 },
  { name: "Ulimboka Kasege", amount: 32000 },
  { name: "Vaileth Milinga", amount: 51500 },
  { name: "William Nditie", amount: 17500 },
  { name: "Yusuph Kapufi", amount: 43500 },
  { name: "Zaituni Mlaponi", amount: 29500 },
  { name: "Anselm Kabyemera", amount: 56500 },
  { name: "Bertha Mwanri", amount: 35000 },
  { name: "Cosmas Njovu", amount: 22500 },
  { name: "Dorah Kipobota", amount: 48000 },
  { name: "Ephraim Mwandosya", amount: 30500 },
  { name: "Frida Kalombo", amount: 54500 },
  { name: "Gerald Kihampa", amount: 25000 },
  { name: "Haika Mziray", amount: 42000 },
  { name: "Isaya Mwangaza", amount: 19000 },
  { name: "Joyce Kamugisha", amount: 50000 },
  { name: "Kenneth Mbwambo", amount: 36000 },
  { name: "Leila Mkombozi", amount: 27500 },
  { name: "Majaliwa Simba", amount: 57000 },
  { name: "Najma Kijazi", amount: 33500 },
  { name: "Othman Makamba", amount: 45000 },
  { name: "Pili Mwananzila", amount: 20000 },
  { name: "Raphael Rutashobya", amount: 38500 },
  { name: "Salome Kagine", amount: 52500 },
  { name: "Thomas Lukuvi", amount: 26000 },
  { name: "Upendo Kipesha", amount: 47000 },
  { name: "Vincent Mpogolo", amount: 31500 },
  { name: "Witness Ndibalema", amount: 53500 },
  { name: "Yahya Mchomvu", amount: 24500 },
  { name: "Zamda Kichwabuta", amount: 40000 },
  { name: "Anwar Mkuchika", amount: 18000 },
  { name: "Belinda Kingunge", amount: 49000 },
  { name: "Christian Mzindakaya", amount: 35500 },
  { name: "Domina Kawawa", amount: 56000 },
  { name: "Eliud Kambona", amount: 23500 },
  { name: "Fatma Sokoine", amount: 41500 },
  { name: "Gabriel Kolimba", amount: 29000 },
  { name: "Hussein Rupia", amount: 50500 },
  { name: "Irene Kahama", amount: 34000 },
  { name: "Julius Bomani", amount: 21000 },
  { name: "Khadija Malecela", amount: 46500 },
  { name: "Leonard Warioba", amount: 37500 },
  { name: "Magreth Cleopa", amount: 54000 },
  { name: "Nassoro Fundikira", amount: 25500 },
  { name: "Oliver Sykes", amount: 43000 },
  { name: "Paschal Mzena", amount: 30000 },
  { name: "Rahel Mbilinyi", amount: 48500 },
  { name: "Steven Mwakikosa", amount: 22000 },
  { name: "Tumaini Mwanjisi", amount: 51000 }
];

export function buildCompliantLivePayouts(): LivePayout[] {
  return RAW_LIVE_PAYOUT_MEMBERS.map((m, i) => ({
    id: 2000 + i,
    name: m.name,
    rawTzsAmount: m.amount,
    amountStr: `TZS ${m.amount.toLocaleString()}`,
    tzsStr: `TZS ${m.amount.toLocaleString()}`
  }));
}

// ============================================================================
// SYSTEM DATA EXPORT & INITIALIZATION
// ============================================================================

export function initOrLoadSystemData() {
  const storedVersion = storageGet(STORAGE_KEY_VERSION);
  if (storedVersion !== STORAGE_VERSION_TAG) {
    storageRemove(STORAGE_KEY_ACTIVE_ORDERS);
    storageRemove(STORAGE_KEY_ACTIVE_PAYOUTS);
    storageRemove(STORAGE_KEY_ACTIVE_COMMENTS);
    try {
      if (typeof window !== "undefined" && window.localStorage) {
        window.localStorage.removeItem("orderverify_active_orders");
        window.localStorage.removeItem("orderverify_verified_orders");
        window.localStorage.removeItem("orderverify_user_balance");
        window.localStorage.removeItem("orderverify_net_profit");
        window.localStorage.removeItem("orderverify_has_pending_withdrawal");
        window.localStorage.setItem("orderverify_orders_catalog_version", STORAGE_VERSION_TAG);
      }
    } catch (e) {}
  }

  const livePayouts = buildCompliantLivePayouts();
  const comments = buildCompliantComments();
  const orderData = MASTER_EXACT_ORDERS;

  storageSet(STORAGE_KEY_VERSION, STORAGE_VERSION_TAG);
  storageSet(STORAGE_KEY_ACTIVE_ORDERS, JSON.stringify(orderData));
  storageSet(STORAGE_KEY_ACTIVE_PAYOUTS, JSON.stringify(livePayouts));
  storageSet(STORAGE_KEY_ACTIVE_COMMENTS, JSON.stringify(comments));

  return {
    orderData,
    livePayouts,
    comments
  };
}

const initialSystemState = initOrLoadSystemData();

export let orderData: Order[] = initialSystemState.orderData;
export let livePayouts: LivePayout[] = initialSystemState.livePayouts;
export let initialComments: CommentItem[] = initialSystemState.comments;

export const update6HourDataIfChanged = () => {};
export const generate6HourComments = (): CommentItem[] => initialComments;
