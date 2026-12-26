import {convertJsonToSav, convertSavToJson} from "./converter/converter.js";

//for number formatting
const compact = new Intl.NumberFormat('en-US', {
  notation: 'compact',
  maximumFractionDigits: 2,
});

//STAT VAR DECLARES START
var magnite, bismor, umanite, croppa, enor, jadiz, 
    errorCube, phazyonite, blankOC,
    barleybulb, maltStar, starchNut, yeastCone,
    credits;

var seasonlvls = [0, 0, 0, 0, 0, 0, 0];
//pairs of claimed, total
var seasonTrees = [[0, 80], [0, 91], [0, 91], [0, 90], [0, 90], [0, 88], [0, 84]];
// lists of character stats, ordered as Driller, Gunner, Engi, Scout
var classPromos = [0, 0, 0, 0];
var totalEnemiesKilled = 0;

var dlcTotal = 0;
var hasStreamerDlc = 0;
var hasSupporterDlc = 0;

//achievement list
var achList = [
    {
        name: "Advanced Robotics",
        image: "Achievement_AdvancedRobotics.png",
        unlocked: 0,
        color: " #fbcf27"
    },
    {
        name: "Approved Greenbeard",
        image: "Achievement_ApprovedGreenbeard.png",
        unlocked: 0,
        color: " #8934eb"
    },
    {
        name: "Barrel Kicker",
        image: "Achievement_BarrelKicker.png",
        unlocked: 0,
        color:  " #fbcf27"
    },
    {
        name: "Barrel Rider",
        image: "Achievement_BarrelRider.png",
        unlocked: 0,
        color:  " #fbcf27"
    },
    {
        name: "Big Game Hunter",
        image: "Achievement_BigGameHunter.png",
        unlocked: 0,
        color: " #8934eb"
    },
    {
        name: "Big Spender",
        image: "Achievement_BigSpender.png",
        unlocked: 0,
        color: " #8934eb"
    },
    {
        name: "Bosco, You're The Best",
        image: "Achievement_BoscoYoureTheBest.png",
        unlocked: 0,
        color: " #8934eb"
    },
    {
        name: "Bring Your A-Game",
        image: "Achievement_BringYourA-Game.png",
        unlocked: 0,
        color:  " #fbcf27"
    },
    {
        name: "Car Pool",
        image: "Achievement_CarPool.png",
        unlocked: 0,
        color:  " #fbcf27"
    },
    {
        name: "Consistent Performance",
        image: "Achievement_ConsistentPerformance.png",
        unlocked: 0,
        color:  " #fbcf27"
    },
    {
        name: "Corporate Climber",
        image: "Achievement_CorporateClimber.png",
        unlocked: 0,
        color: " #8934eb"
    },
    {
        name: "Darwin Award",
        image: "Achievement_DarwinAward.png",
        unlocked: 0,
        color:  " #fbcf27"
    },
    {
        name: "Deep For Speed",
        image: "Achievement_DeepForSpeed.png",
        unlocked: 0,
        color: " #8934eb"
    },
    {
        name: "Designated Decoy",
        image: "Achievement_DesignatedDecoy.png",
        unlocked: 0,
        color:  " #fbcf27"
    },
    {
        name: "Disc Jockey",
        image: "Achievement_DiscJockey.png",
        unlocked: 0,
        color:  " #fbcf27"
    },
    {
        name: "Drill-by Shooting",
        image: "Achievement_Drill-byShooting.png",
        unlocked: 0,
        color:  " #fbcf27"
    },
    {
        name: "Elite Diver",
        image: "Achievement_EliteDiver.png",
        unlocked: 0,
        color: " #8934eb"
    },
    {
        name: "Employee Of The Month",
        image: "Achievement_EmployeeOfTheMonth.png",
        unlocked: 0,
        color:  " #fbcf27"
    },
    {
        name: "Expert Miner",
        image: "Achievement_ExpertMiner.png",
        unlocked: 0,
        color:  " #fbcf27"
    },
    {
        name: "Exploring My Options",
        image: "Achievement_ExploringMyOptions.png",
        unlocked: 0,
        color:  " #fbcf27"
    },
    {
        name: "Farmer",
        image: "Achievement_Farmer.png",
        unlocked: 0,
        color:  " #fbcf27"
    },
    {
        name: "Feelin' Perky",
        image: "Achievement_FeelinPerky.png",
        unlocked: 0,
        color:  " #fbcf27"
    },
    {
        name: "Foreign Objects in the Launch Bay",
        image: "Achievement_ForeignObjectsInTheLaunchBay.png",
        unlocked: 0,
        color:  " #fbcf27"
    },
    {
        name: "Full Team Ahead",
        image: "Achievement_FullTeamAhead.png",
        unlocked: 0,
        color: " #8934eb"
    },
    {
        name: "Going Deeper",
        image: "Achievement_GoingDeeper.png",
        unlocked: 0,
        color: " #8934eb"
    },
    {
        name: "Going Lethal",
        image: "Achievement_GoingLethal.png",
        unlocked: 0,
        color: " #8934eb"
    },
    {
        name: "Gold-Tier Employee",
        image: "Achievement_Gold-TierEmployee.png",
        unlocked: 0,
        color: " #8934eb"
    },
    {
        name: "Good Shepherd",
        image: "Achievement_GoodShepherd.png",
        unlocked: 0,
        color:  " #fbcf27"
    },
    {
        name: "Happy Feet",
        image: "Achievement_HappyFeet.png",
        unlocked: 0,
        color:  " #fbcf27"
    },
    {
        name: "Hat Trick",
        image: "Achievement_HatTrick.png",
        unlocked: 0,
        color: " #8934eb"
    },
    {
        name: "Hi Ho, Silver - Away!",
        image: "Achievement_HiHoSilver-Away.png",
        unlocked: 0,
        color:  " #fbcf27"
    },
    {
        name: "Hit 'em Where It Hurts",
        image: "Achievement_HitemWhereItHurts.png",
        unlocked: 0,
        color:  " #fbcf27"
    },
    {
        name: "If Only I Got Paid For This...",
        image: "Achievement_IfOnlyIGotPaidForThis.png",
        unlocked: 0,
        color:  " #fbcf27"
    },
    {
        name: "I Like It Down Here",
        image: "Achievement_ILikeItDownHere.png",
        unlocked: 0,
        color:  " #fbcf27"
    },
    {
        name: "It's My Party",
        image: "Achievement_ItsMyParty.png",
        unlocked: 0,
        color:  " #fbcf27"
    },
    {
        name: "Jeweler",
        image: "Achievement_Jeweler.png",
        unlocked: 0,
        color:  " #fbcf27"
    },
    {
        name: "Just Another Bug Hunt",
        image: "Achievement_JustAnotherBugHunt.png",
        unlocked: 0,
        color:  " #fbcf27"
    },
    {
        name: "Karl Would Be Proud",
        image: "Achievement_KarlWouldBeProud.png",
        unlocked: 0,
        color:  " #fbcf27"
    },
    {
        name: "Legendary-Team",
        image: "Achievement_Legendary-Team.png",
        unlocked: 0,
        color: " #8934eb"
    },
    {
        name: "Legendary Miner",
        image: "Achievement_LegendaryMiner.png",
        unlocked: 0,
        color: " #8934eb"
    },
    {
        name: "Like A Well-Oiled Machine",
        image: "Achievement_LikeAWell-OiledMachine.png",
        unlocked: 0,
        color:  " #fbcf27"
    },
    {
        name: "Lone Wolf",
        image: "Achievement_LoneWolf.png",
        unlocked: 0,
        color: " #8934eb"
    },
    {
        name: "Management Approves",
        image: "Achievement_ManagementApproves.png",
        unlocked: 0,
        color:  " #fbcf27"
    },
    {
        name: "Miner",
        image: "Achievement_Miner.png",
        unlocked: 0,
        color: " #8934eb"
    },
    {
        name: "Mini Fixer",
        image: "Achievement_MiniFixer.png",
        unlocked: 0,
        color: " #8934eb"
    },
    {
        name: "Movin' On Up",
        image: "Achievement_MovinOnUp.png",
        unlocked: 0,
        color: " #8934eb"
    },
    {
        name: "Mustacho",
        image: "Achievement_Mustacho.png",
        unlocked: 0,
        color:  " #fbcf27"
    },
    {
        name: "Mutated Scavenger",
        image: "Achievement_MutatedScavenger.png",
        unlocked: 0,
        color:  " #fbcf27"
    },
    {
        name: "Now We Have A BET-C",
        image: "Achievement_NowWeHaveABET-C.png",
        unlocked: 0,
        color: " #8934eb"
    },
    {
        name: "Party Time!",
        image: "Achievement_PartyTime.png",
        unlocked: 0,
        color:  " #fbcf27"
    },
    {
        name: "Performance Matters",
        image: "Achievement_PerformanceMatters.png",
        unlocked: 0,
        color:  " #fbcf27"
    },
    {
        name: "Pest Control",
        image: "Achievement_PestControl.png",
        unlocked: 0,
        color:  " #fbcf27"
    },
    {
        name: "Pro-Team",
        image: "Achievement_Pro-Team.png",
        unlocked: 0,
        color: " #8934eb"
    },
    {
        name: "Prospector",
        image: "Achievement_Prospector.png",
        unlocked: 0,
        color:  " #fbcf27"
    },
    {
        name: "Rock Solid",
        image: "Achievement_RockSolid.png",
        unlocked: 0,
        color:  " #fbcf27"
    },
    {
        name: "Roller Coaster",
        image: "Achievement_RollerCoaster.png",
        unlocked: 0,
        color:  " #fbcf27"
    },
    {
        name: "See You Later, Detonator!",
        image: "Achievement_SeeYouLaterDetonator.png",
        unlocked: 0,
        color: " #8934eb"
    },
    {
        name: "Self Control",
        image: "Achievement_SelfControl.png",
        unlocked: 0,
        color:  " #fbcf27"
    },
    {
        name: "Silver-Tier Employee",
        image: "Achievement_Silver-TierEmployee.png",
        unlocked: 0,
        color: " #8934eb"
    },
    {
        name: "State Of The Art",
        image: "Achievement_StateOfTheArt.png",
        unlocked: 0,
        color:  " #fbcf27"
    },
    {
        name: "Stepping It Up",
        image: "Achievement_SteppingItUp.png",
        unlocked: 0,
        color:  " #fbcf27"
    },
    {
        name: "That's Not How You Play This Game",
        image: "Achievement_ThatsNotHowYouPlayThisGame.png",
        unlocked: 0,
        color:  " #fbcf27"
    },
    {
        name: "The A-Team",
        image: "Achievement_TheA-Team.png",
        unlocked: 0,
        color:  " #fbcf27"
    },
    {
        name: "Thick-Skinned",
        image: "Achievement_Thick-Skinned.png",
        unlocked: 0,
        color:  " #fbcf27"
    },
    {
        name: "Time Well Spent",
        image: "Achievement_TimeWellSpent.png",
        unlocked: 0,
        color:  " #fbcf27"
    },
    {
        name: "Total Makeover",
        image: "Achievement_TotalMakeover.png",
        unlocked: 0,
        color:  " #fbcf27"
    },
    {
        name: "Veteran Diver",
        image: "Achievement_VeteranDiver.png",
        unlocked: 0,
        color: " #8934eb"
    },
    {
        name: "What Are These Things?",
        image: "Achievement_WhatAreTheseThings.png",
        unlocked: 0,
        color: " #8934eb"
    },
    {
        name: "Without A Paddle",
        image: "Achievement_WithoutAPaddle.png",
        unlocked: 0,
        color:  " #fbcf27"
    }
];

//stat list
var statList = [
  {
    "guid": "00b4ce05ae3fb64faad54777f20fc3ba",
    "name": "Weekly Promotion Assignments",
    "driller": 0,
    "scout": 0,
    "engi": 0,
    "gunner": 0
  },
  {
    "guid": "fb6def697d7dc446945be089ff5757b0",
    "name": "Facility Unlock Assignment",
    "driller": 0,
    "scout": 0,
    "engi": 0,
    "gunner": 0
  },
  {
    "guid": "a5d5468d10057f4e89dc740e6a29e1f1",
    "name": "Weapon License Assignments",
    "driller": 0,
    "scout": 0,
    "engi": 0,
    "gunner": 0
  },
  {
    "guid": "25b829f99213ee4a9869ec16569d241f",
    "name": "Total Credits Tipped",
    "driller": 0,
    "scout": 0,
    "engi": 0,
    "gunner": 0
  },
  {
    "guid": "3796ad72af4695419f71d5a88c485a64",
    "name": "Bone Fragments (S06)",
    "driller": 0,
    "scout": 0,
    "engi": 0,
    "gunner": 0
  },
  {
    "guid": "f165765dd92a2341a956b7ab7e342570",
    "name": "Azure Weald",
    "driller": 0,
    "scout": 0,
    "engi": 0,
    "gunner": 0
  },
  {
    "guid": "c8d72ca0bd467d4f92bee1cb8f09975f",
    "name": "Crystalline Caverns",
    "driller": 0,
    "scout": 0,
    "engi": 0,
    "gunner": 0
  },
  {
    "guid": "527833fc053c9e47a20c71c739279263",
    "name": "Deep Dives Completed",
    "driller": 0,
    "scout": 0,
    "engi": 0,
    "gunner": 0
  },
  {
    "guid": "ac1fc6081fe17d4daaeffc8c64aad9c8",
    "name": "Best Deep Dive Time",
    "driller": 0,
    "scout": 0,
    "engi": 0,
    "gunner": 0
  },
  {
    "guid": "007683095fcff84595d6475228d78133",
    "name": "Deep Scans",
    "driller": 0,
    "scout": 0,
    "engi": 0,
    "gunner": 0
  },
  {
    "guid": "c4897a0f90059c41a5e1b778fcf859af",
    "name": "Driller",
    "driller": 0,
    "scout": 0,
    "engi": 0,
    "gunner": 0
  },
  {
    "guid": "39f41f8b87eed544b757ad3084db4a56",
    "name": "Egg Hunts",
    "driller": 0,
    "scout": 0,
    "engi": 0,
    "gunner": 0
  },
  {
    "guid": "ff10aa15b8bb8f49983b634c1dfe2cc7",
    "name": "Eliminations",
    "driller": 0,
    "scout": 0,
    "engi": 0,
    "gunner": 0
  },
  {
    "guid": "05fae951892e934f8ca22582e4874338",
    "name": "Elite Deep Dives Completed",
    "driller": 0,
    "scout": 0,
    "engi": 0,
    "gunner": 0
  },
  {
    "guid": "f7203594bca8654b8749b62a5d683aa2",
    "name": "Best Elite Deep Dive Time",
    "driller": 0,
    "scout": 0,
    "engi": 0,
    "gunner": 0
  },
  {
    "guid": "d6e1ba9c5d23fa4ab36466778f13da71",
    "name": "Engineer",
    "driller": 0,
    "scout": 0,
    "engi": 0,
    "gunner": 0
  },
  {
    "guid": "d786609e70dcf747ad2bbfe093708618",
    "name": "Escort Duties",
    "driller": 0,
    "scout": 0,
    "engi": 0,
    "gunner": 0
  },
  {
    "guid": "4439a4587274144d8ea7871d78bf413f",
    "name": "Industrial Sabotage",
    "driller": 0,
    "scout": 0,
    "engi": 0,
    "gunner": 0
  },
  {
    "guid": "67b04c64c431c44297b3a24820163e54",
    "name": "Fungus Bogs",
    "driller": 0,
    "scout": 0,
    "engi": 0,
    "gunner": 0
  },
  {
    "guid": "22249055a35db74eb1fe1f32a5047593",
    "name": "Gunner",
    "driller": 0,
    "scout": 0,
    "engi": 0,
    "gunner": 0
  },
  {
    "guid": "b0ab4b4701a5594da74b7a19419604cb",
    "name": "Hazard 3+",
    "driller": 0,
    "scout": 0,
    "engi": 0,
    "gunner": 0
  },
  {
    "guid": "cb53ca795698c64d8e0e017737a2fe88",
    "name": "Hazard 5",
    "driller": 0,
    "scout": 0,
    "engi": 0,
    "gunner": 0
  },
  {
    "guid": "a128c89baecd5b4ca55e591ea1657604",
    "name": "Heavy Extractions",
    "driller": 0,
    "scout": 0,
    "engi": 0,
    "gunner": 0
  },
  {
    "guid": "06ae65fe33c85146a8c0d80304e51e3a",
    "name": "Hollow Bough",
    "driller": 0,
    "scout": 0,
    "engi": 0,
    "gunner": 0
  },
  {
    "guid": "baaceec8b58dfd48846bd67c16d56b90",
    "name": "Glacial Strata",
    "driller": 0,
    "scout": 0,
    "engi": 0,
    "gunner": 0
  },
  {
    "guid": "f782a6a2aeffae418731fe13541fd8cf",
    "name": "Dense Biozone",
    "driller": 0,
    "scout": 0,
    "engi": 0,
    "gunner": 0
  },
  {
    "guid": "86fd5f6246223f4e8abe7bb6554d049e",
    "name": "Magma Core",
    "driller": 0,
    "scout": 0,
    "engi": 0,
    "gunner": 0
  },
  {
    "guid": "a8b3d4e6f87eb549bbdfd70959dc18d4",
    "name": "Mining Expeditions",
    "driller": 0,
    "scout": 0,
    "engi": 0,
    "gunner": 0
  },
  {
    "guid": "4d9fe46706252a42ab5ced528f37b437",
    "name": "Ossuary Depths",
    "driller": 0,
    "scout": 0,
    "engi": 0,
    "gunner": 0
  },
  {
    "guid": "fd41463ad3932f4ba378132078b3890f",
    "name": "Point Extractions",
    "driller": 0,
    "scout": 0,
    "engi": 0,
    "gunner": 0
  },
  {
    "guid": "b787a9dfd242934786b39534939d3e17",
    "name": "Radioactive Exclusion Zone",
    "driller": 0,
    "scout": 0,
    "engi": 0,
    "gunner": 0
  },
  {
    "guid": "b8a82208f7d6ca45a97ca5c44023e640",
    "name": "On-Site Refining",
    "driller": 0,
    "scout": 0,
    "engi": 0,
    "gunner": 0
  },
  {
    "guid": "cadd2557633002469cce14ba34dcda05",
    "name": "Salt Pits",
    "driller": 0,
    "scout": 0,
    "engi": 0,
    "gunner": 0
  },
  {
    "guid": "c282e05dcd38e5468ac2ba9a8c35de5e",
    "name": "Salvage Operations",
    "driller": 0,
    "scout": 0,
    "engi": 0,
    "gunner": 0
  },
  {
    "guid": "66f2d5273af4cb41bf9bf65907671d9a",
    "name": "Sandblasted Corridors",
    "driller": 0,
    "scout": 0,
    "engi": 0,
    "gunner": 0
  },
  {
    "guid": "e3e825fc837f354889075523949c2e1a",
    "name": "Scout",
    "driller": 0,
    "scout": 0,
    "engi": 0,
    "gunner": 0
  },
  {
    "guid": "3c419ab137e6724b9d1756eb82ec84c9",
    "name": "Season Challenges Completed",
    "driller": 0,
    "scout": 0,
    "engi": 0,
    "gunner": 0
  },
  {
    "guid": "ae890e3a5304604da04cc52959de8a77",
    "name": "Season Events Completed",
    "driller": 0,
    "scout": 0,
    "engi": 0,
    "gunner": 0
  },
  {
    "guid": "1303e451de761d4796cd0bd5e2a682e0",
    "name": "Secondary Missions Completed",
    "driller": 0,
    "scout": 0,
    "engi": 0,
    "gunner": 0
  },
  {
    "guid": "75381c780da5e640b49d7f1fffa098ef",
    "name": "Assignment Missions Completed",
    "driller": 0,
    "scout": 0,
    "engi": 0,
    "gunner": 0
  },
  {
    "guid": "b6c420076d16cc4aa68fa7950cdec328",
    "name": "Assignments Completed",
    "driller": 0,
    "scout": 0,
    "engi": 0,
    "gunner": 0
  },
  {
    "guid": "d839bca48ae243468b5da06e7bd0e4c8",
    "name": "Missions Completed",
    "driller": 0,
    "scout": 0,
    "engi": 0,
    "gunner": 0
  },
  {
    "guid": "53f7fe1c000efb439e4d0e11698887ec",
    "name": "Solo Missions Completed",
    "driller": 0,
    "scout": 0,
    "engi": 0,
    "gunner": 0
  },
  {
    "guid": "11871ba21556ee41b4564d82cb6e6409",
    "name": "Tutorials Completed",
    "driller": 0,
    "scout": 0,
    "engi": 0,
    "gunner": 0
  },
  {
    "guid": "f59d016eb340534a9b392ac17f734598",
    "name": "Core Rifts Closed",
    "driller": 0,
    "scout": 0,
    "engi": 0,
    "gunner": 0
  },
  {
    "guid": "7c278cd58280dd44972fa08b283906c7",
    "name": "Cosmetic Mastery Levels",
    "driller": 0,
    "scout": 0,
    "engi": 0,
    "gunner": 0
  },
  {
    "guid": "0d3fa6b2aa694f45808ac6cc42fe1616",
    "name": "Cosmetics Forged",
    "driller": 0,
    "scout": 0,
    "engi": 0,
    "gunner": 0
  },
  {
    "guid": "ca6cc44c8148554dbd469f2224870718",
    "name": "Forging Mastery Levels",
    "driller": 0,
    "scout": 0,
    "engi": 0,
    "gunner": 0
  },
  {
    "guid": "3a0ceefa38e9dc49bc0bf2b80d387fae",
    "name": "Weapon Overclocks Forged",
    "driller": 0,
    "scout": 0,
    "engi": 0,
    "gunner": 0
  },
  {
    "guid": "ef9bfe8e66c7064fbcbf260ff058fd39",
    "name": "Weapon Skins Forged",
    "driller": 0,
    "scout": 0,
    "engi": 0,
    "gunner": 0
  },
  {
    "guid": "b770e8ab5f0ffa48aa764d839c092f5d",
    "name": "Data Cells Collected",
    "driller": 0,
    "scout": 0,
    "engi": 0,
    "gunner": 0
  },
  {
    "guid": "fcc4bdafb0400b4caba6b30c506e5b19",
    "name": "Total Downs",
    "driller": 0,
    "scout": 0,
    "engi": 0,
    "gunner": 0
  },
  {
    "guid": "8fa187f7d6c09a4bb2128d39ca723e36",
    "name": "Downs While Drunk",
    "driller": 0,
    "scout": 0,
    "engi": 0,
    "gunner": 0
  },
  {
    "guid": "f803c36f7517bf479202063bbe5b68c6",
    "name": "Distance Travelled",
    "driller": 0,
    "scout": 0,
    "engi": 0,
    "gunner": 0
  },
  {
    "guid": "da7ff06c61da374da5f526e10a9b0629",
    "name": "Special Beers Unlocked",
    "driller": 0,
    "scout": 0,
    "engi": 0,
    "gunner": 0
  },
  {
    "guid": "111bdae028b21c409579d6f7ff5be606",
    "name": "Beverages Consumed",
    "driller": 0,
    "scout": 0,
    "engi": 0,
    "gunner": 0
  },
  {
    "guid": "2e4784bfaff4614cb340dea1b8611743",
    "name": "Beverage Rounds Ordered",
    "driller": 0,
    "scout": 0,
    "engi": 0,
    "gunner": 0
  },
  {
    "guid": "34b679e5fc836d458c5e839d9075c06e",
    "name": "Equipment Upgrades Purchased",
    "driller": 0,
    "scout": 0,
    "engi": 0,
    "gunner": 0
  },
  {
    "guid": "ab69dd4c2fb28842a666841e9b43cb8a",
    "name": "Credits Spent on Jetty Boot",
    "driller": 0,
    "scout": 0,
    "engi": 0,
    "gunner": 0
  },
  {
    "guid": "e77ad95bdfa17d438e5bfe1ca6bf690a",
    "name": "Enemies Killed",
    "driller": 0,
    "scout": 0,
    "engi": 0,
    "gunner": 0
  },
  {
    "guid": "f86b76d826b95b45a16467936927db1b",
    "name": "Character Level-Ups",
    "driller": 0,
    "scout": 0,
    "engi": 0,
    "gunner": 0
  },
  {
    "guid": "d0fc16584756b541b8708ffc3c2ac6a2",
    "name": "Minerals Mined",
    "driller": 0,
    "scout": 0,
    "engi": 0,
    "gunner": 0
  },
  {
    "guid": "5c98d1fe116d004da8d159bd322386ff",
    "name": "Plague Hearts (S04)",
    "driller": 0,
    "scout": 0,
    "engi": 0,
    "gunner": 0
  },
  {
    "guid": "aefccea9b9762b418b7402de9b27117a",
    "name": "Plague Cleaned",
    "driller": 0,
    "scout": 0,
    "engi": 0,
    "gunner": 0
  },
  {
    "guid": "bdcc3f1f8121004f95b22c23d1881082",
    "name": "Apoca Bloom",
    "driller": 0,
    "scout": 0,
    "engi": 0,
    "gunner": 0
  },
  {
    "guid": "f06c98a0b831064f814768b1777bcdff",
    "name": "Boolo Cap",
    "driller": 0,
    "scout": 0,
    "engi": 0,
    "gunner": 0
  },
  {
    "guid": "a9610daa691fe84aadaee9fd5c750c76",
    "name": "Bha Barnacle",
    "driller": 0,
    "scout": 0,
    "engi": 0,
    "gunner": 0
  },
  {
    "guid": "fd8044909d293c4abb6a30c4c8d16c65",
    "name": "Glyphid Eggs",
    "driller": 0,
    "scout": 0,
    "engi": 0,
    "gunner": 0
  },
  {
    "guid": "e66bb4ba96efe1458bda728f1005013e",
    "name": "Dystrum",
    "driller": 0,
    "scout": 0,
    "engi": 0,
    "gunner": 0
  },
  {
    "guid": "c375787852e61f4bae94b13995d73bc4",
    "name": "Ebonut",
    "driller": 0,
    "scout": 0,
    "engi": 0,
    "gunner": 0
  },
  {
    "guid": "d6845a5cfad9e6439cf98a66d80c5d73",
    "name": "Gunk Seed",
    "driller": 0,
    "scout": 0,
    "engi": 0,
    "gunner": 0
  },
  {
    "guid": "56ae355d474ec94b9c7eb4eb39d786b0",
    "name": "Fossils",
    "driller": 0,
    "scout": 0,
    "engi": 0,
    "gunner": 0
  },
  {
    "guid": "fc637f52ca5f664998ccc36dfc83a388",
    "name": "Hollomite",
    "driller": 0,
    "scout": 0,
    "engi": 0,
    "gunner": 0
  },
  {
    "guid": "6c4d21996eb2644690dcd3618b5b9c27",
    "name": "Fester Fleas",
    "driller": 0,
    "scout": 0,
    "engi": 0,
    "gunner": 0
  },
  {
    "guid": "57f21f5d735f1944b08a63395ccd6da7",
    "name": "Mission Time",
    "driller": 0,
    "scout": 0,
    "engi": 0,
    "gunner": 0
  },
  {
    "guid": "dc257ebd58cfd045abcc98c930eaed5e",
    "name": "Accessory Items Purchased",
    "driller": 0,
    "scout": 0,
    "engi": 0,
    "gunner": 0
  },
  {
    "guid": "c863ff5dd6d4b94d8c171f20e164b5c3",
    "name": "Duck and Covers Completed",
    "driller": 0,
    "scout": 0,
    "engi": 0,
    "gunner": 0
  },
  {
    "guid": "b2f6d678359a8a4a9f5b54f90b9d1d39",
    "name": "Cave Leech Clusters Completed",
    "driller": 0,
    "scout": 0,
    "engi": 0,
    "gunner": 0
  },
  {
    "guid": "4b5cae9d52e2b349b2f259b70ce8be1c",
    "name": "Core Corruptions Completed",
    "driller": 0,
    "scout": 0,
    "engi": 0,
    "gunner": 0
  },
  {
    "guid": "1e703d2914ea704a91674e765e705119",
    "name": "Double Warnings Completed",
    "driller": 0,
    "scout": 0,
    "engi": 0,
    "gunner": 0
  },
  {
    "guid": "c44aa131f5b988438a19ebadf8d3a354",
    "name": "Exploder Infestations Completed",
    "driller": 0,
    "scout": 0,
    "engi": 0,
    "gunner": 0
  },
  {
    "guid": "0b5091cc41a0b548b7f26d35fc87a4a8",
    "name": "Haunted Caves Completed",
    "driller": 0,
    "scout": 0,
    "engi": 0,
    "gunner": 0
  },
  {
    "guid": "ac92c0f444d4954b99ee8e3d0e0d8c3e",
    "name": "Elite Threats Completed",
    "driller": 0,
    "scout": 0,
    "engi": 0,
    "gunner": 0
  },
  {
    "guid": "d1dab4224a7bca4393275e1efdb285af",
    "name": "Parasites Completed",
    "driller": 0,
    "scout": 0,
    "engi": 0,
    "gunner": 0
  },
  {
    "guid": "ddf8ebb0b8558047a286d72057aadf33",
    "name": "Lethal Enemies Completed",
    "driller": 0,
    "scout": 0,
    "engi": 0,
    "gunner": 0
  },
  {
    "guid": "ed18ff9ba468d842905bdc5d6a3af753",
    "name": "Mactera Plagues Completed",
    "driller": 0,
    "scout": 0,
    "engi": 0,
    "gunner": 0
  },
  {
    "guid": "85beb1807e055947aa4b5e43a2372374",
    "name": "Low Oxygens Completed",
    "driller": 0,
    "scout": 0,
    "engi": 0,
    "gunner": 0
  },
  {
    "guid": "1705bd8e32402e4e8a4dcda5e21a4974",
    "name": "Shield Disruptions Completed",
    "driller": 0,
    "scout": 0,
    "engi": 0,
    "gunner": 0
  },
  {
    "guid": "e60541cdf7be654ca7c78df075bcd925",
    "name": "Pit Jaw Colony Missions Completed",
    "driller": 0,
    "scout": 0,
    "engi": 0,
    "gunner": 0
  },
  {
    "guid": "1fe5c65555717c4a8ecf25a7dea1a71e",
    "name": "Lithophage Outbreaks Completed",
    "driller": 0,
    "scout": 0,
    "engi": 0,
    "gunner": 0
  },
  {
    "guid": "234d524a08825842a100bcdd77f20476",
    "name": "Regenerative Bugs Completed",
    "driller": 0,
    "scout": 0,
    "engi": 0,
    "gunner": 0
  },
  {
    "guid": "3e11ee7791d88346bd0e1324827c04ef",
    "name": "Rival Presences Completed",
    "driller": 0,
    "scout": 0,
    "engi": 0,
    "gunner": 0
  },
  {
    "guid": "1fbb5aefa41b9d469cfd00a899401bda",
    "name": "Ebonite Outbreaks Completed",
    "driller": 0,
    "scout": 0,
    "engi": 0,
    "gunner": 0
  },
  {
    "guid": "a72ef40e61b7104cb2199b81dceb307e",
    "name": "Scrab Nesting Grounds Completed",
    "driller": 0,
    "scout": 0,
    "engi": 0,
    "gunner": 0
  },
  {
    "guid": "2b58f4d1b7fecf4db68169e50bc63cc3",
    "name": "Swarmageddons Completed",
    "driller": 0,
    "scout": 0,
    "engi": 0,
    "gunner": 0
  },
  {
    "guid": "314ec8797cc6444ea8683416d9e394f3",
    "name": "S7 - unknown",
    "driller": 0,
    "scout": 0,
    "engi": 0,
    "gunner": 0
  },
  {
    "guid": "be48185532f49d45be45a4bf5efaa4cc",
    "name": "S7 - unknown",
    "driller": 0,
    "scout": 0,
    "engi": 0,
    "gunner": 0
  },
  {
    "guid": "9a51034d7d1037439a4d94df581ab2a7",
    "name": "S7 - unknown",
    "driller": 0,
    "scout": 0,
    "engi": 0,
    "gunner": 0
  },
  {
    "guid": "bf3edad61b89e5468788004c449f1014",
    "name": "S7 - unknown",
    "driller": 0,
    "scout": 0,
    "engi": 0,
    "gunner": 0
  },
  {
    "guid": "c8b681e71cca9c45bdd91ac6c4ead4f6",
    "name": "S7 - unknown",
    "driller": 0,
    "scout": 0,
    "engi": 0,
    "gunner": 0
  },
  {
    "guid": "1a28cd31c745b94b8f151c6efce6e5e1",
    "name": "High Gravity Missions Completed",
    "driller": 0,
    "scout": 0,
    "engi": 0,
    "gunner": 0
  },
  {
    "guid": "c8fa5ecc7aa8df4c9095a4496ec10a21",
    "name": "Nitra Debt",
    "driller": 0,
    "scout": 0,
    "engi": 0,
    "gunner": 0
  }
];

//custom awards each has level 0-3 or 0/1, name, desc
var awards = {
  specialist: {
    level: 0,
    name: "Specialist",
    description: "You know your stuff on one specific class.  The other classes, maybe not so much.",
  },
  balanced: {
    level: 0,
    name: "Balanced",
    description: "The true jack of all trades, you play every class roughly evenly.",
  },
  drillerPlayer: {
    level: 0,
    name: "Driller Player",
    description: "You’ve promoted Driller to at least silver.",
  },
  gunnerPlayer: {
    level: 0,
    name: "Gunner Player",
    description: "You’ve promoted Gunner to at least silver.",
  },
  engiPlayer: {
    level: 0,
    name: "Engineer Player",
    description: "You’ve promoted Engineer to at least silver.",
  },
  scoutPlayer: {
    level: 0,
    name: "Scout Player",
    description: "You’ve promoted scout to at least silver.",
  },
  tutorialCompleted: {
    level: 0,
    name: "Tutorial Completed",
    description: "You completed the tutorial.  Now you can play the game.",
  },
  achievementHunter: {
    level: 0,
    name: "Achievement Hunter",
    description: "You got x/69 of the achievements.  Nice.",
  },
  contentCreator: {
    level: 0,
    name: "ContentCreator",
    description: "Wait a minute, have I seen your name somewhere?",
  },
  dlcCon: {
    level: 0,
    name: "DLC Connoisseur",
    description: "You’ve obtained x/14 of the DLCs.  A true drip connoisseur.",
  },
  supporter: {
    level: 0,
    name: "Supporter",
    description: "You’ve got at least one of the supporter upgrades.",
  },
  phasmacordian: {
    level: 0,
    name: "Phasmacord Member",
    description: "Hey, I know you!",
  },
  hoxxesHiveclear: {
    level: 0,
    name: "Hoxxes HiveClearer",
    description: "You’ve completed Phasmacidal’s Hoxxes HiveClearing challenge.  Hoxxes bends to your will.",
  },
  wereRichPI: {
    level: 0,
    name: "We’re Rich: π",
    description: "You’ve collected 3,141,592 credits or more.",
  },
  wereRichNormal: {
    level: 0,
    name: "We’re Rich!",
    description: "You’ve got some credits in your pouch.",
  },
  lloydsRegular: {
    level: 0,
    name: "Lloyd’s Regular",
    description: "You’ve bought some drinks at the bar.",
  },
  strangeThing: {
    level: 0,
    name: "Strange Thing",
    description: "You’ve found a few ERR://23¤Y%/…  What the heck is this?",
  },
  youtuber: {
    level: 0,
    name: "YOUTUBER",
    description: "You post DRG content on your Youtube Channel at ",
  },
  gsg: {
    level: 0,
    name: "GSG",
    description: "Part of the ship, part of the crew.",
  },
  fomo: {
    level: 0,
    name: "FOMO Enjoyer",
    description: "You got x/13 of the FOMO cosmetics and all you got was this lousy badge.",
  },
  seasonedSeasoner: {
    level: 0,
    name: "Seasoned Seasoner",
    description: "You’ve completed some season passes and trees.",
  },
  seriousOvertime: {
    level: 0,
    name: "Serious Overtime",
    description: "You put some extra hours into a particular season pass.",
  },
  technicalPlayer: {
    level: 0,
    name: "Technical Player",
    description: "You know that the base game is easy, and probably some obscure facts.",
  },
  timeWellSpent: {
    level: 0,
    name: "Time Well Spent",
    description: "You’ve spent some time in the mines.  Time for a shower, miner.",
  },
  blueLevel: {
    level: 0,
    name: "Blue Level go BRR",
    description: "You know that the player level must go up.",
  },
  bismor: {
    level: 0,
    name: "BISMOR",
    description: "Your admiration for bismor knows no bounds.",
  },
  boscoYTB: {
    level: 0,
    name: "Bosco, You’re The Best!",
    description: "You’ve done quite a few solo missions.",
  },
  exterminator: {
    level: 0,
    name: "Exterminator",
    description: "The bug population has been thinned a bit because of you.",
  },
  playercardContributor: {
    level: 0,
    name: "PlayerCard Contributor",
    description: "You’ve suggested a feature that got implemented or pointed out a bug that got squashed.  Thanks :)",
  },
  certifiedGreenbeard: {
    level: 0,
    name: "Certified Greenbeard",
    description: "You’re just getting started.  Welcome to the team.",
  },
  forgeMaster: {
    level: 0,
    name: "forgeMaster",
    description: "You’ve forged all of the overclocks currently in the game.",
  },
  fancyPants: {
    level: 0,
    name: "Fancy Pants",
    description: "You’ve bought out the cosmetic shop.",
  },
  perkedUp: {
    level: 0,
    name: "Perked Up",
    description: "The perk tree never stood a chance.",
  },
  jettyBootMaster: {
    level: 0,
    name: "Jetty Boot Master",
    description: "The Jetty Boot high score in your lobby is 90 or above.",
  },
  barrelHoopMaster: {
    level: 0,
    name: "Barrel Hoop Master",
    description: "Your barrel hoop 100-kick highscore is impressive.",
  },
  barrelArmor: {
    level: 0,
    name: "Barrel Armor",
    description: "You have all of the barrel-related achievements.  Nicely done.",
  },
  deepDiveDoer: {
    level: 0,
    name: "Deep Dive Doer",
    description: "You’ve completed some deep dives.",
  },
  fullMinersManual: {
    level: 0,
    name: "Full Miner’s Manual",
    description: "You have every entry in the miner’s manual unlocked.  Knowledge is power!",
  },
  mushroom: {
    level: 0,
    name: "Mushroom",
    description: "Mushroom.",
  }
};

var dlcList = [
  {
    "name": "Dark Future",
    "unlocked": 0,
  },
  {
    "name": "MegaCorp",
    "unlocked": 0,
  },
  {
    "name": "Roughneck",
    "unlocked": 0,
  },
  {
    "name": "Dawn of the Dread",
    "unlocked": 0,
  },
  {
    "name": "Rival Tech",
    "unlocked": 0,
  },
  {
    "name": "Robot Rebellion",
    "unlocked": 0,
  },
  {
    "name": "BioHazard",
    "unlocked": 0,
  },
  {
    "name": "Decontaminator",
    "unlocked": 0,
  },
  {
    "name": "Order of the Deep",
    "unlocked": 0,
  },
  {
    "name": "Skullcrusher",
    "unlocked": 0,
  },
  {
    "name": "Relic Raider",
    "unlocked": 0,
  },
  {
    "name": "Rocked and Loaded",
    "unlocked": 0,
  },
  {
    "name": "Supporter Upgrade",
    "unlocked": 0,
  },
  {
    "name": "Supporter II Upgrade",
    "unlocked": 0,
  },
  {
    "name": "Content Creator Partner Pack",
    "unlocked": 0,
  }
];


//STAT VARS END


function loadSavFile() {
    const fileReader = new FileReader();
    fileReader.fileName = this.files[0].name;

    fileReader.onload = function (e) {
        parseSavJson(fileReader.fileName + ".json", convertSavToJson(new Uint8Array(e.target.result)));
    };

    fileReader.readAsArrayBuffer(this.files[0]);
}

//Search the SAV file by name field and return value (may be number or further structure)
function getValueByStatName(JSONObj, statName){
    for (const entry in JSONObj){
        if (JSONObj[entry].name == statName){
            //console.log("GETVALUE found: " + statName + " " + JSONObj[entry].value);
            return JSONObj[entry].value;
        }
    }
    return "NOT FOUND";
}

function getNestedValue(JSONPass, NameStack){
    if(NameStack.indexOf("-") != -1){
        const stack = NameStack.split("-");
        for (const entry in JSONPass){
            if (JSONPass[entry].name == stack[0]){
                //console.log("GETNESTEDVALUE found: " + stack[0] + JSONPass[entry].value);
                return getNestedValue(JSONPass[entry].value, NameStack.substring(NameStack.indexOf("-")+1));
            }
    }
    } else {
        return getValueByStatName(JSONPass, NameStack)
    }
}

//recreate the achievement picker list with the current info
function createAchievementPicker(){
  var achBoxDiv = document.getElementById('achBox');
  achBoxDiv.innerHTML = "";

  let html = "<fieldset id='achPicker'><legend>4. What achievements do you have? <span style='color:#8934eb'> (Some are filled in from save data)</span></legend>";
  html += "<label><input type='checkbox' id='toggleACH'>Select All</label><br><br><div class='twoColGrid'>"

  for (const achEntry in achList) {
    const isChecked = achList[achEntry].unlocked != 0 ? "checked" : "";
    html += `<label>
      <input type='checkbox' name='achPick[]' ${isChecked}>
      <img src='./assets/AchievementIcons/${achList[achEntry].image}' style='height:16px'>
      <span style='color:${achList[achEntry].color}'>${achList[achEntry].name}</span>
    </label>`;
  }
  html += "</div></fieldset>";
  achBoxDiv.innerHTML += html;

  const fieldset = document.getElementById('achPicker');
  const toggleAll = document.getElementById('toggleACH');
  toggleAll.addEventListener('change', (e) => {
    const checkboxes = fieldset.querySelectorAll('input[type="checkbox"]:not(#toggleACH)');
    checkboxes.forEach(cb => cb.checked = e.target.checked);
    for (const checkEntry in checkboxes){
      const changedBox = checkboxes[checkEntry];
      //console.log(changedBox.id);
      if(changedBox.id == "toggleACH" || changedBox.id == undefined){
        continue;
      }
      const lookingFor = changedBox.parentElement.textContent.trim();
      //console.log("ACH: " + changedBox.checked + ',  ' + lookingFor);
      if(changedBox.checked){
      achList.find(a => a.name === lookingFor).unlocked = 1;
      } else {
      achList.find(a => a.name === lookingFor).unlocked = 0;
      }
    }
    updateCardAchievements();
  });
  fieldset.addEventListener('change', (event) => {
    const changedBox = event.target;
    //console.log(changedBox.id);
    if(changedBox.id == "toggleACH" || changedBox.id == undefined){
        return;
    }
    const lookingFor = changedBox.parentElement.textContent.trim();
    //console.log("ACH: " + changedBox.checked + ',  ' + lookingFor);
    if(lookingFor == "Select All"){
      return;
    }
    if(changedBox.checked){
      achList.find(a => a.name === lookingFor).unlocked = 1;
    } else {
      achList.find(a => a.name === lookingFor).unlocked = 0;
    }
    updateCardAchievements();
  });
  
}//end ach pick update

//recreate the dlc picker list with the current info
function createDlcPicker(){
  var dlcBoxDiv = document.getElementById('dlcBox');
  dlcBoxDiv.innerHTML = "";

  let html = "<fieldset id='dlcPicker'><legend>5. What DLCs do you have?</legend>";
  html += "<label><input type='checkbox' id='toggleDLC'> Select All</label><br><br><div class='twoColGrid'>"

  for (const dlcEntry in dlcList) {
    const isChecked = dlcList[dlcEntry].unlocked != 0 ? "checked" : "";
    html += `<label>
      <input type='checkbox' name='dlcPick[]' ${isChecked}>
      ${dlcList[dlcEntry].name}
    </label>`;
  }
  html += "</div></fieldset>";
  dlcBoxDiv.innerHTML += html;

  const fieldset = document.getElementById('dlcPicker');
  const toggleAll = document.getElementById('toggleDLC');
  toggleAll.addEventListener('change', (e) => {
    const checkboxes = fieldset.querySelectorAll('input[type="checkbox"]:not(#toggleDLC)');
    checkboxes.forEach(cb => cb.checked = e.target.checked);
    for (const checkEntry in checkboxes){
      const changedBox = checkboxes[checkEntry];
      //console.log(changedBox.id);
      if(changedBox.id == "toggleDLC" || changedBox.id == undefined){
        continue;
      }
      const lookingFor = changedBox.parentElement.textContent.trim();
      //console.log("DLC: " + changedBox.checked + ',  ' + lookingFor);
      if(changedBox.checked){
      dlcList.find(a => a.name === lookingFor).unlocked = 1;
      } else {
      dlcList.find(a => a.name === lookingFor).unlocked = 0;
      }
    }

  });
  fieldset.addEventListener('change', (event) => {
    const changedBox = event.target;
    //console.log(changedBox.id);
    if(changedBox.id == "toggleDLC" || changedBox.id == undefined){
        return;
    }
    const lookingFor = changedBox.parentElement.textContent.trim();
    //console.log("DLC: " + changedBox.checked + ',  ' + lookingFor);
    if(changedBox.checked){
      dlcList.find(a => a.name === lookingFor).unlocked = 1;
    } else {
      dlcList.find(a => a.name === lookingFor).unlocked = 0;
    }

  });
  
}//end dlc pick update

function forceUpdateCard(){
  updateCardAchievements();
  updateCardPayerName();
  updateSeasonSegment();
  updateClassSegment();
  updateResourceSegment();
}

function updateCardAchievements(){
  const achSegment = document.getElementById("cardAchievementSegment");
  achSegment.innerHTML = "";
  for (const achEntry in achList){
    const achImg = achList[achEntry].image;
    const achUnlock = achList[achEntry].unlocked;
    const newAchSquare = document.createElement("img");
    newAchSquare.src = "./assets/AchievementIcons/" + achImg;
    newAchSquare.style.width = "32px";
    if(!achUnlock){
      newAchSquare.style.opacity = "50%";
      newAchSquare.style.filter = "grayscale(1)";
    }
    achSegment.appendChild(newAchSquare);
  }
}

function updateCardPayerName(){
  const playerTitleDiv = document.getElementById("cardPlayerTitle");
  const playerName = document.getElementById("playerNameInput").value;
  playerTitleDiv.innerHTML = playerName;
}

function updateSeasonSegment(){
  const seasonSegment = document.getElementById("cardSeasonSegment");
  seasonSegment.innerHTML = "";

  var seasonImg;
  var seasonEntry;

  seasonImg = document.createElement("img");
  seasonImg.src = "./assets/Season Plates/Season01_Logo.png";
  seasonImg.style.width = "125px";
  seasonSegment.appendChild(seasonImg);

  seasonImg = document.createElement("img");
  seasonImg.src = "./assets/Season Plates/Season02_Logo.png";
  seasonImg.style.width = "125px";
  seasonSegment.appendChild(seasonImg);

  seasonImg = document.createElement("img");
  seasonImg.src = "./assets/Season Plates/Season03_Logo.png";
  seasonImg.style.width = "125px";
  seasonSegment.appendChild(seasonImg);

  seasonImg = document.createElement("img");
  seasonImg.src = "./assets/Season Plates/Season04_Logo.png";
  seasonImg.style.width = "125px";
  seasonSegment.appendChild(seasonImg);

  seasonImg = document.createElement("img");
  seasonImg.src = "./assets/Season Plates/Season05_Logo.png";
  seasonImg.style.width = "125px";
  seasonSegment.appendChild(seasonImg);

  seasonImg = document.createElement("img");
  seasonImg.src = "./assets/Season Plates/Season06_Logo.png";
  seasonImg.style.width = "125px";
  seasonSegment.appendChild(seasonImg);

  seasonImg = document.createElement("img");
  seasonImg.src = "./assets/Season Plates/Icon_Season7_Logo.png";
  seasonImg.style.width = "125px";
  seasonSegment.appendChild(seasonImg);

  for(let seasonNum = 0; seasonNum < 7; seasonNum++){
    seasonImg = document.createElement("img");
    seasonImg.src = "./assets/MiscImages/PP_icon.png";
    seasonImg.style.width = "20px";
    seasonEntry = document.createElement("div");
    seasonEntry.appendChild(seasonImg);
    seasonEntry.innerHTML += seasonlvls[seasonNum] + " ";
    seasonEntry.style.justifyContent = "center";
    seasonEntry.style.alignItems = "center";
    seasonEntry.style.paddingLeft = "5%";
    seasonImg = document.createElement("img");
    seasonImg.src = "./assets/Season Plates/Scrip_0"+(seasonNum+1)+"_icon.png";
    seasonImg.style.width = "20px";
    seasonEntry.appendChild(seasonImg);
    seasonEntry.innerHTML += seasonTrees[seasonNum][0] + "/" + seasonTrees[seasonNum][1];
    seasonSegment.appendChild(seasonEntry);
  }

}

function updateClassSegment(){
  const classSegment = document.getElementById("cardClassSegment");
  classSegment.innerHTML = "";

  var classIcon, classEntry;
  classEntry = document.createElement("div");
  classEntry.id = "drillerEntry";
  classIcon = document.createElement("img");
  classIcon.src = "./assets/ClassIcons/Driller_icon.png";
  classIcon.style.width = "100px";
  classEntry.appendChild(classIcon);
  classSegment.appendChild(classEntry);

  classEntry = document.createElement("div");
  classEntry.id = "engineerEntry";
  classIcon = document.createElement("img");
  classIcon.src = "./assets/ClassIcons/Engineer_icon.png";
  classIcon.style.width = "100px";
  classEntry.appendChild(classIcon);
  classSegment.appendChild(classEntry);

  classEntry = document.createElement("div");
  classEntry.id = "gunnerEntry";
  classIcon = document.createElement("img");
  classIcon.src = "./assets/ClassIcons/Gunner_icon.png";
  classIcon.style.width = "100px";
  classEntry.appendChild(classIcon);
  classSegment.appendChild(classEntry);

  classEntry = document.createElement("div");
  classEntry.id = "scoutEntry";
  classIcon = document.createElement("img");
  classIcon.src = "./assets/ClassIcons/Scout_icon.png";
  classIcon.style.width = "100px";
  classEntry.appendChild(classIcon);
  classSegment.appendChild(classEntry);
}
  
function updateResourceSegment(){
  const resourceSegment = document.getElementById("cardResourceSegment");
  resourceSegment.innerHTML = "";

  var resIcon;

  resIcon = document.createElement("img");
  resIcon.src = "./assets/Resource Icons/Credit.png";
  resIcon.style.width = "20px";
  resourceSegment.appendChild(resIcon);
  resourceSegment.innerHTML += credits + " |   ";

  resIcon = document.createElement("img");
  resIcon.src = "./assets/Resource Icons/Magnite_icon.png";
  resIcon.style.width = "20px";
  resourceSegment.appendChild(resIcon);
  resourceSegment.innerHTML += magnite + " |   ";

  resIcon = document.createElement("img");
  resIcon.src = "./assets/Resource Icons/Bismor_icon.png";
  resIcon.style.width = "20px";
  resourceSegment.appendChild(resIcon);
  resourceSegment.innerHTML += bismor + " |   ";

  resIcon = document.createElement("img");
  resIcon.src = "./assets/Resource Icons/Croppa_icon.png";
  resIcon.style.width = "20px";
  resourceSegment.appendChild(resIcon);
  resourceSegment.innerHTML += croppa + " |   ";

  resIcon = document.createElement("img");
  resIcon.src = "./assets/Resource Icons/Enor_pearl_icon.png";
  resIcon.style.width = "20px";
  resourceSegment.appendChild(resIcon);
  resourceSegment.innerHTML += enor + " |   ";

  resIcon = document.createElement("img");
  resIcon.src = "./assets/Resource Icons/Jadiz_icon.png";
  resIcon.style.width = "20px";
  resourceSegment.appendChild(resIcon);
  resourceSegment.innerHTML += jadiz + " |   ";

  resIcon = document.createElement("img");
  resIcon.src = "./assets/Resource Icons/Umanite_icon.png";
  resIcon.style.width = "20px";
  resourceSegment.appendChild(resIcon);
  resourceSegment.innerHTML += umanite + " |   ";

  resIcon = document.createElement("img");
  resIcon.src = "./assets/Resource Icons/Unknown_artifact_icon.png";
  resIcon.style.width = "20px";
  resourceSegment.appendChild(resIcon);
  resourceSegment.innerHTML += errorCube + " |   ";

  resIcon = document.createElement("img");
  resIcon.src = "./assets/Resource Icons/Barley_bulb_icon.png";
  resIcon.style.width = "20px";
  resourceSegment.appendChild(resIcon);
  resourceSegment.innerHTML += barleybulb + " |   ";

  resIcon = document.createElement("img");
  resIcon.src = "./assets/Resource Icons/Malt_star_icon.png";
  resIcon.style.width = "20px";
  resourceSegment.appendChild(resIcon);
  resourceSegment.innerHTML += maltStar + " |   ";

  resIcon = document.createElement("img");
  resIcon.src = "./assets/Resource Icons/Starch_nut_icon.png";
  resIcon.style.width = "20px";
  resourceSegment.appendChild(resIcon);
  resourceSegment.innerHTML += starchNut + " |   ";

  resIcon = document.createElement("img");
  resIcon.src = "./assets/Resource Icons/Yeast_cone_icon.png";
  resIcon.style.width = "20px";
  resourceSegment.appendChild(resIcon);
  resourceSegment.innerHTML += yeastCone + " |   ";

  resIcon = document.createElement("img");
  resIcon.src = "./assets/Resource Icons/Phazyonite_icon.png";
  resIcon.style.width = "20px";
  resourceSegment.appendChild(resIcon);
  resourceSegment.innerHTML += phazyonite + " |   ";

  resIcon = document.createElement("img");
  resIcon.src = "./assets/Resource Icons/Matrix_core_icon.png";
  resIcon.style.width = "20px";
  resourceSegment.appendChild(resIcon);
  resourceSegment.innerHTML += blankOC + " |   ";
}

function parseSavJson(filename, jsonFile){
    console.log("Starting file parse...");

    //Disable the save file chooser so multiple don't get added, things get weird
    document.getElementById('savFileInput').disabled = true;
    const JSONObj = JSON.parse(jsonFile);
    console.log(JSONObj);

    //get resource counts
    const resourceArray = getValueByStatName(JSONObj, "Resources")[0].value;

    //magnite aaded8766c227d408032afd18d63561e
    //bismor af0dc4fe8361bb48b32c92cc97e21de7
    //umanite 5f2bcf8347760a42a23b6edc07c0941d
    //croppa 8aa7fb43293a0b49b8be42ffe068a44c
    //enor 488d05146f5f754ba3d4610d08c0603e
    //jadiz 22bc4f7d07d13e43bfca81bd9c14b1af
    //errorCube 5828652c9a5de845a9e2e1b8b463c516
    //phazyonite 67668aae828fdb48a9111e1b912dbfa4
    //barleyBulb 22daa757ad7a8049891b17edcc2fe098
    //maltStar 41ea550c1d46c54bbe2e9ca5a7accb06
    //starchNut 72312204e287bc41815540a0cf881280
    //yeastCone 078548b93232c04085f892e084a74100
    //blankOC a10cb2853871fb499ac854a1cde2202c
    // Iterate through the resource array and match each resource ID to the name above
    for (const resEntry in resourceArray){
        const resID = resourceArray[resEntry][0];
        const count = Number(resourceArray[resEntry][1]);
        
        switch (resID){
            case "aaded8766c227d408032afd18d63561e":
                magnite = count;
                //console.log("magnite as " + magnite);
                break;
            case "af0dc4fe8361bb48b32c92cc97e21de7":
                bismor = count;
                //console.log("bismor as " + bismor);
                break;
            case "5f2bcf8347760a42a23b6edc07c0941d":
                umanite = count;
                //console.log("umanite as " + umanite);
                break;
            case "8aa7fb43293a0b49b8be42ffe068a44c":
                croppa = count;
                //console.log("croppa as " + croppa);
                break;
            case "488d05146f5f754ba3d4610d08c0603e":
                enor = count;
                //console.log("enor as " + enor);
                break;
            case "22bc4f7d07d13e43bfca81bd9c14b1af":
                jadiz = count;
                //console.log("jadiz as " + jadiz);
                break;
            case "5828652c9a5de845a9e2e1b8b463c516":
                errorCube = count;
                //console.log("errorCube as " + errorCube);
                break;
            case "67668aae828fdb48a9111e1b912dbfa4":
                phazyonite = count;
                //console.log("phazyonite as " + phazyonite);
                break;
            case "22daa757ad7a8049891b17edcc2fe098":
                barleybulb = count;
                //console.log("barleybulb as " + barleybulb);
                break;
            case "41ea550c1d46c54bbe2e9ca5a7accb06":
                maltStar = count;
                //console.log("maltStar as " + maltStar);
                break;
            case "72312204e287bc41815540a0cf881280":
                starchNut = count;
                //console.log("starchNut as " + starchNut);
                break;
            case "078548b93232c04085f892e084a74100":
                yeastCone = count;
                //console.log("yeastCone as " + yeastCone);
                break;
            case "a10cb2853871fb499ac854a1cde2202c":
                blankOC = count;
                //console.log("blankOC as " + blankOC);
                break;
            default:
                console.log("Unknown resource: " + resID + ", " + count);
        }
    }

    //get credit count
    credits = compact.format(Number(getValueByStatName(JSONObj, "Credits")));
    //console.log("Got credits: " + credits);

    //get season levels and trees
    const seasonArray = getNestedValue(JSONObj, "SeasonSave-Seasons");
    //console.log("Got seasons: " + seasonArray);
    for (const seasonEntry in seasonArray){
      const seasonID = seasonArray[seasonEntry][0];
      const seasonLvl = Math.floor(Number(getValueByStatName(seasonArray[seasonEntry][1], "XP"))/5000);
      const seasonTreeArray = getValueByStatName(seasonArray[seasonEntry][1], "NodesBought");
      var seasonNodeClaimed = 0;
      for (const nodeEntry in seasonTreeArray){
        if(seasonTreeArray[nodeEntry][1] == true){
            seasonNodeClaimed ++;
        }
      }

      //Season IDS in order
      //a47d407ec0e4364892ce2e03de7df0b3
      //b860b55f1d1bb54d8ee2e41fda9f5838
      //d8810f6c76d374419ae6a18ef5b3ba26
      //0a3ae2198ca5b649b56e4e11d6762ac6
      //82f3091744bbde4db1a0c6766c0716ef
      //e1bf9763d4582e4fb4f6de7f40554632
      //??
      switch (seasonID){
          case "a47d407ec0e4364892ce2e03de7df0b3":
                seasonlvls[0] = seasonLvl;
                seasonTrees[0][0] = seasonNodeClaimed;
                break;
          case "b860b55f1d1bb54d8ee2e41fda9f5838":
                seasonlvls[1] = seasonLvl;
                seasonTrees[1][0] = seasonNodeClaimed;
                break;
          case "d8810f6c76d374419ae6a18ef5b3ba26":
                seasonlvls[2] = seasonLvl;
                seasonTrees[2][0] = seasonNodeClaimed;
                break;
          case "0a3ae2198ca5b649b56e4e11d6762ac6":
                seasonlvls[3] = seasonLvl;
                seasonTrees[3][0] = seasonNodeClaimed;
                break;
          case "82f3091744bbde4db1a0c6766c0716ef":
                seasonlvls[4] = seasonLvl;
                seasonTrees[4][0] = seasonNodeClaimed;
                break;
          case "e1bf9763d4582e4fb4f6de7f40554632":
                seasonlvls[5] = seasonLvl;
                seasonTrees[5][0] = seasonNodeClaimed;
                break;
          case "ffbb9b9722b47b46b3e678cb06ebe1ec":
                seasonlvls[6] = seasonLvl;
                seasonTrees[6][0] = seasonNodeClaimed;
                break;
          default:
                console.log("Unknown season: " + seasonID + ", " + seasonLvl + ", " + seasonNodeClaimed);
      }
    }

  //console.log("Got seasons levels as: " + seasonlvls);
  //console.log(seasonTrees);

  //get class promos
    const classArray = getValueByStatName(JSONObj, "CharacterSaves");
    for (const classEntry in classArray){
      const classID = getValueByStatName(classArray[classEntry], "SavegameID");
      const classPromo = getValueByStatName(classArray[classEntry], "TimesRetired");

      // Driller: 9edd56f1eebcc5488d5b5e5b80b62db4
      // Gunner: ae56e180fec0c44d96fa29c28366b97b 
      // Engi: 85ef626c65f1024a8dfeb5d0f3909d2e 
      // Scout: 30d8ea17d8fbba4c95306de9655c2f8c
      // Null: 6e68d5d66fe647458ecec5462768b128

      switch (classID){
          case "9edd56f1eebcc5488d5b5e5b80b62db4":
                classPromos[0] = classPromo;
                break;
          case "ae56e180fec0c44d96fa29c28366b97b":
                classPromos[1] = classPromo;
                break;
          case "85ef626c65f1024a8dfeb5d0f3909d2e":
                classPromos[2] = classPromo;
                break;
          case "30d8ea17d8fbba4c95306de9655c2f8c":
                classPromos[3] = classPromo;
                break;
          case "6e68d5d66fe647458ecec5462768b128":
                //This is the class save template, do nothing
                break;        
          default:
                console.log("Unknown class: " + classID + ", " + classPromo);
      }
    }

  //console.log("Got class promos as: " + classPromos);

  //Get enemies killed (dedicated)
  const enemyKillsArray = getValueByStatName(JSONObj, "EnemiesKilled");
  for (const enemyEntry in enemyKillsArray){
    totalEnemiesKilled += enemyKillsArray[enemyEntry][1];
  }
  //console.log("Got total bug kills as: " + totalEnemiesKilled);

  //get statistics per class as saved by the game
  const statArray = getNestedValue(JSONObj, "MissionStatsSave-Counters");
  var statFlag;
  for (const statEntry in statArray){
    statFlag = 0;
    const statID = getValueByStatName(statArray[statEntry], "MissionStatID");
    const classID = getValueByStatName(statArray[statEntry], "PlayerClassID");
    const statVal = getValueByStatName(statArray[statEntry], "Value");
    
    //this is inefficient af, who cares (again!)
    for (const statListEntry in statList){
      if (statList[statListEntry].guid == statID){
        //found the right stat, now match to the class
        switch (classID){
          case "9edd56f1eebcc5488d5b5e5b80b62db4":
                statList[statListEntry].driller = statVal;
                break;
          case "ae56e180fec0c44d96fa29c28366b97b":
                statList[statListEntry].gunner = statVal;
                break;
          case "85ef626c65f1024a8dfeb5d0f3909d2e":
                statList[statListEntry].engi = statVal;
                break;
          case "30d8ea17d8fbba4c95306de9655c2f8c":
                statList[statListEntry].scout = statVal;
                break;
          case "6e68d5d66fe647458ecec5462768b128":
                //This is the class save template, do nothing
                break;        
          default:
                console.log("Unknown class: " + classID);
          }
        
        statFlag = 1;
        break;
      }
    }
    if (!statFlag){
      console.log("Unknown statistic: " + statID + ", " + classID + ", " + statVal);
    }    
  }
  //console.log(statList);

  //look at DLC list NVM THIS DOESN'T WORK
  //const dlcArray = getNestedValue(JSONObj, "GameDLCSave-AnnouncedIDs");
  //streamer bada00e990cd714ea2f030d5dab0904f
  //supporter 29890a33832bce4da38e1fee4c004ee5
  //supporterII f60c4517f5ce2d4bae3b2800f3c01d79
//  for (const dlcEntry in dlcArray){
//    const dlcID = dlcArray[dlcEntry];
//    switch(dlcID){
//      case "bada00e990cd714ea2f030d5dab0904f":
//        console.log("Found Streamer DLC");
//        hasStreamerDlc = 1;
//        break;
//     case "29890a33832bce4da38e1fee4c004ee5":
//        console.log("Found Supporter DLC");
//        hasSupporterDlc = 1;
//        break;
//      case "f60c4517f5ce2d4bae3b2800f3c01d79":
//        console.log("Found Supporter II DLC");
//        hasSupporterDlc = 1;
//        break;
//      default:
        //do nada
//    }
//    dlcTotal++;
//  }

  
  //Get achievements and see how many are unlocked
  //nvm I can't get these from Steam sav, only windows ones
  //BUT I can infer some from the stats
  
  //Complete your first assignment
  if ((classPromos[0] + classPromos[1] + classPromos[2] + classPromos[3] > 0)||
     statList.find(a => a.name === "Assignments Completed").driller >= 1 ||
     statList.find(a => a.name === "Assignments Completed").engi >= 1 || 
     statList.find(a => a.name === "Assignments Completed").gunner >= 1 ||
     statList.find(a => a.name === "Assignments Completed").scout >= 1){
  achList.find(a => a.name === "Approved Greenbeard").unlocked = 1;}

  //Participate in killing 40 Dreadnoughts
  if (enemyKillsArray.find(a => a[0] === "602aecfdb948f040b4e6fccdd411d9db")[1] +
      enemyKillsArray.find(a => a[0] === "226855d616038c4b8cad71fd698852a4")[1] +
      enemyKillsArray.find(a => a[0] === "395d2a3fe45220419e0b3aa013c65359")[1] >= 40){
  achList.find(a => a.name === "Big Game Hunter").unlocked = 1;}

  //Promote any two dwarves at least once
  if (classPromos.filter(x => x >= 1).length >= 2){
  achList.find(a => a.name === "Corporate Climber").unlocked = 1;}

  //Complete any Deep Dive in under 45 minutes
  if ((statList.find(a => a.name === "Best Deep Dive Time").driller < 2700 && statList.find(a => a.name === "Best Deep Dive Time").driller > 0) ||
      (statList.find(a => a.name === "Best Deep Dive Time").engi < 2700 && statList.find(a => a.name === "Best Deep Dive Time").engi > 0) ||
      (statList.find(a => a.name === "Best Deep Dive Time").gunner < 2700 && statList.find(a => a.name === "Best Deep Dive Time").gunner > 0) ||
      (statList.find(a => a.name === "Best Deep Dive Time").scout < 2700 && statList.find(a => a.name === "Best Deep Dive Time").scout > 0) ||
      (statList.find(a => a.name === "Best Elite Deep Dive Time").driller < 2700 && statList.find(a => a.name === "Best Elite Deep Dive Time").driller > 0) ||
      (statList.find(a => a.name === "Best Elite Deep Dive Time").engi < 2700 && statList.find(a => a.name === "Best Elite Deep Dive Time").engi > 0) ||
      (statList.find(a => a.name === "Best Elite Deep Dive Time").gunner < 2700 && statList.find(a => a.name === "Best Elite Deep Dive Time").gunner > 0) ||
      (statList.find(a => a.name === "Best Elite Deep Dive Time").scout < 2700 && statList.find(a => a.name === "Best Elite Deep Dive Time").scout > 0)){
  achList.find(a => a.name === "Deep For Speed").unlocked = 1;}

  //Complete an Elite Deep Dive
  if(statList.find(a => a.name === "Elite Deep Dives Completed").driller >= 1 ||
     statList.find(a => a.name === "Elite Deep Dives Completed").engi >= 1 ||
     statList.find(a => a.name === "Elite Deep Dives Completed").gunner >= 1 ||
     statList.find(a => a.name === "Elite Deep Dives Completed").scout >= 1){
  achList.find(a => a.name === "Elite Diver").unlocked = 1;}

  //Complete 100 Missions
  if(statList.find(a => a.name === "Missions Completed").driller +
     statList.find(a => a.name === "Missions Completed").engi +
     statList.find(a => a.name === "Missions Completed").gunner +
     statList.find(a => a.name === "Missions Completed").scout >= 100){
  achList.find(a => a.name === "Expert Miner").unlocked = 1;}

  //Promote all four Dwarves at least once.
  if (classPromos.filter(x => x >= 1).length == 4){
  achList.find(a => a.name === "Full Team Ahead").unlocked = 1;}

  //Complete a Deep Dive
  if(statList.find(a => a.name === "Deep Dives Completed").driller >= 1 ||
     statList.find(a => a.name === "Deep Dives Completed").engi >= 1 ||
     statList.find(a => a.name === "Deep Dives Completed").gunner >= 1 ||
     statList.find(a => a.name === "Deep Dives Completed").scout >= 1){
  achList.find(a => a.name === "Going Deeper").unlocked = 1;}

  //Successfully complete a Hazard Level 5 mission from start to finish
  if(statList.find(a => a.name === "Hazard 5").driller >= 1 ||
     statList.find(a => a.name === "Hazard 5").engi >= 1 ||
     statList.find(a => a.name === "Hazard 5").gunner >= 1 ||
     statList.find(a => a.name === "Hazard 5").scout >= 1){
  achList.find(a => a.name === "Going Lethal").unlocked = 1;}

  //Earn a gold promotion
  if (classPromos.filter(x => x >= 7).length >= 1){
  achList.find(a => a.name === "Gold-Tier Employee").unlocked = 1;}

  //Promote any three Dwarves at least once.
  if (classPromos.filter(x => x >= 1).length >= 3){
  achList.find(a => a.name === "Hat Trick").unlocked = 1;}

  //Complete 500 Missions
  if(statList.find(a => a.name === "Missions Completed").driller +
     statList.find(a => a.name === "Missions Completed").engi +
     statList.find(a => a.name === "Missions Completed").gunner +
     statList.find(a => a.name === "Missions Completed").scout >= 500){
  achList.find(a => a.name === "Legendary Miner").unlocked = 1;}

  //Earn Gold Promotions for all four dwarves.
  if (classPromos.filter(x => x >= 7).length == 4){
  achList.find(a => a.name === "Legendary-Team").unlocked = 1;}

  //Complete your first mission
  if(statList.find(a => a.name === "Missions Completed").driller +
     statList.find(a => a.name === "Missions Completed").engi +
     statList.find(a => a.name === "Missions Completed").gunner +
     statList.find(a => a.name === "Missions Completed").scout >= 1){
  achList.find(a => a.name === "Miner").unlocked = 1;}

  //Promote any Dwarf at least once
  if (classPromos.filter(x => x >= 1).length >= 1){
  achList.find(a => a.name === "Movin' On Up").unlocked = 1;}

  //Defeat and fix a BET-C
  if (enemyKillsArray.find(a => a[0] === "b6a70effc2f2694e87d638399508dc6d")[1] >= 2){
  achList.find(a => a.name === "Now We Have A BET-C").unlocked = 1;}

  //Earn Silver Promotions for all four dwarves
  if (classPromos.filter(x => x >= 4).length == 4){
  achList.find(a => a.name === "Pro-Team").unlocked = 1;}

  //Participate in killing 20 Bulk Detonators
  if (enemyKillsArray.find(a => a[0] === "e9b250ddc1d383448e61483eeeb024f9")[1] >= 20){
  achList.find(a => a.name === "See You Later, Detonator!").unlocked = 1;}

  //Earn a silver promotion
  if (classPromos.filter(x => x >= 4).length >= 1){
  achList.find(a => a.name === "Silver-Tier Employee").unlocked = 1;}

  //Complete any 5 deep dives
  if(statList.find(a => a.name === "Elite Deep Dives Completed").driller +
     statList.find(a => a.name === "Elite Deep Dives Completed").engi +
     statList.find(a => a.name === "Elite Deep Dives Completed").gunner +
     statList.find(a => a.name === "Elite Deep Dives Completed").scout +
     statList.find(a => a.name === "Deep Dives Completed").driller +
     statList.find(a => a.name === "Deep Dives Completed").engi +
     statList.find(a => a.name === "Deep Dives Completed").gunner +
     statList.find(a => a.name === "Deep Dives Completed").scout >= 5){
  achList.find(a => a.name === "Veteran Diver").unlocked = 1;}

  //What a team player. You've paid for 25 rounds at the Abyss Bar
  if (statList.find(a => a.name === "Beverage Rounds Ordered").driller +
     statList.find(a => a.name === "Beverage Rounds Ordered").engi +
     statList.find(a => a.name === "Beverage Rounds Ordered").gunner +
     statList.find(a => a.name === "Beverage Rounds Ordered").scout >= 25){
  achList.find(a => a.name === "Big Spender").unlocked = 1;}

  //You've completed 100 Solo missions. Most impressive
  if (statList.find(a => a.name === "Solo Missions Completed").driller +
     statList.find(a => a.name === "Solo Missions Completed").engi +
     statList.find(a => a.name === "Solo Missions Completed").gunner +
     statList.find(a => a.name === "Solo Missions Completed").scout >= 100){
  achList.find(a => a.name === "Bosco, You're The Best").unlocked = 1;}

  //You've completed 10 Solo missions. Most impressive
  if (statList.find(a => a.name === "Solo Missions Completed").driller +
     statList.find(a => a.name === "Solo Missions Completed").engi +
     statList.find(a => a.name === "Solo Missions Completed").gunner +
     statList.find(a => a.name === "Solo Missions Completed").scout >= 10){
  achList.find(a => a.name === "Lone Wolf").unlocked = 1;}
  
  //deposit 5 error cubes
  if (errorCube >= 5){
  achList.find(a => a.name === "What Are These Things?").unlocked = 1;}

  //fix 50 mini mules 
  if (statList.find(a => a.name === "Salvage Operations").driller +
     statList.find(a => a.name === "Salvage Operations").engi +
     statList.find(a => a.name === "Salvage Operations").gunner +
     statList.find(a => a.name === "Salvage Operations").scout >= 25){
  achList.find(a => a.name === "Mini Fixer").unlocked = 1;}

  //console.log(achList);

  //Start section for processing custom awards based on stats (not codes)
  //Show all the initial picker/preview stuff
  createAchievementPicker();
  updateCardAchievements();
  createDlcPicker();
  updateSeasonSegment();
  updateClassSegment();
  updateResourceSegment();
  
  
}//end parse

document.getElementById("savFileInput").addEventListener("change", loadSavFile);
document.getElementById("playerNameInput").addEventListener("input", (event) => {
  updateCardPayerName();
});
