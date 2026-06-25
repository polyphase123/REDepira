// EPIRA 300 MCQ Quiz Questions Database (Truly Unique and Randomized)
const QUIZ_QUESTIONS = [
  {
    "difficulty": "easy",
    "category": "Definitions",
    "question": "Under Section 4 of EPIRA, what term is defined as: \"A person or entity engaged in consolidating electric power demand of end-users in the contestable market, for the purpose of purchasing and reselling electricity on a group basis.\"?",
    "options": {
      "A": "Subtransmission Assets",
      "B": "Generation Company",
      "C": "Stranded contract costs of NPC or DU",
      "D": "Aggregator"
    },
    "answer": "D",
    "explanation": "Section 4 of RA 9136 defines the term 'Aggregator' exactly as: 'A person or entity engaged in consolidating electric power demand of end-users in the contestable market, for the purpose of purchasing and reselling electricity on a group basis.'",
    "id": 1
  },
  {
    "difficulty": "easy",
    "category": "Definitions",
    "question": "Under Section 4 of EPIRA, what term is defined as: \"Electricity end-users who do not have the choice of a supplier of electricity, as may be determined by the ERC.\"?",
    "options": {
      "A": "Restructuring",
      "B": "Commission",
      "C": "End-user",
      "D": "Captive Market"
    },
    "answer": "D",
    "explanation": "Section 4 of RA 9136 defines the term 'Captive Market' exactly as: 'Electricity end-users who do not have the choice of a supplier of electricity, as may be determined by the ERC.'",
    "id": 2
  },
  {
    "difficulty": "easy",
    "category": "Definitions",
    "question": "Under Section 4 of EPIRA, what term is defined as: \"The decision-making body of the ERC composed of a Chairman and four (4) members as provided under Section 38 of the Act.\"?",
    "options": {
      "A": "National Electrification Administration",
      "B": "IPP Administrator",
      "C": "Commission",
      "D": "Distribution Wheeling Charge"
    },
    "answer": "C",
    "explanation": "Section 4 of RA 9136 defines the term 'Commission' exactly as: 'The decision-making body of the ERC composed of a Chairman and four (4) members as provided under Section 38 of the Act.'",
    "id": 3
  },
  {
    "difficulty": "easy",
    "category": "Definitions",
    "question": "Under Section 4 of EPIRA, what term is defined as: \"The electricity end-users who have a choice of a supplier of electricity, as may be determined by the ERC.\"?",
    "options": {
      "A": "National Electrification Administration",
      "B": "Contestable Market",
      "C": "Department of Energy",
      "D": "Distribution Utility"
    },
    "answer": "B",
    "explanation": "Section 4 of RA 9136 defines the term 'Contestable Market' exactly as: 'The electricity end-users who have a choice of a supplier of electricity, as may be determined by the ERC.'",
    "id": 4
  },
  {
    "difficulty": "easy",
    "category": "Definitions",
    "question": "Under Section 4 of EPIRA, what term is defined as: \"The component in the retail rate intended for the cost recovery of customer-related services including, but not limited to, meter reading, billing administration and collection.\"?",
    "options": {
      "A": "Customer Service Charge",
      "B": "Power Sector Assets and Liabilities Management Corporation",
      "C": "Supply of Electricity",
      "D": "Isolated Distribution System"
    },
    "answer": "A",
    "explanation": "Section 4 of RA 9136 defines the term 'Customer Service Charge' exactly as: 'The component in the retail rate intended for the cost recovery of customer-related services including, but not limited to, meter reading, billing administration and collection.'",
    "id": 5
  },
  {
    "difficulty": "easy",
    "category": "Definitions",
    "question": "Under Section 4 of EPIRA, what term is defined as: \"The government agency created pursuant to Republic Act No. 7638 whose expanded functions are provided in the EPIRA Act.\"?",
    "options": {
      "A": "Department of Energy",
      "B": "Supplier",
      "C": "Electric Power Industry Participant",
      "D": "Contestable Market"
    },
    "answer": "A",
    "explanation": "Section 4 of RA 9136 defines the term 'Department of Energy' exactly as: 'The government agency created pursuant to Republic Act No. 7638 whose expanded functions are provided in the EPIRA Act.'",
    "id": 6
  },
  {
    "difficulty": "easy",
    "category": "Definitions",
    "question": "Under Section 4 of EPIRA, what term is defined as: \"The government agency created pursuant to Executive Order No. 127 responsible for financial policies, whose Secretary chairs the PSALM board.\"?",
    "options": {
      "A": "Distribution System",
      "B": "Department of Finance",
      "C": "Inter-Regional Grid Cross Subsidy",
      "D": "Concession Contract"
    },
    "answer": "B",
    "explanation": "Section 4 of RA 9136 defines the term 'Department of Finance' exactly as: 'The government agency created pursuant to Executive Order No. 127 responsible for financial policies, whose Secretary chairs the PSALM board.'",
    "id": 7
  },
  {
    "difficulty": "easy",
    "category": "Definitions",
    "question": "Under Section 4 of EPIRA, what term is defined as: \"The conveyance of electric power by a distribution utility through its distribution system pursuant to the provisions of this Act.\"?",
    "options": {
      "A": "Concession Contract",
      "B": "Distribution of Electricity",
      "C": "Restructuring",
      "D": "Power Sector Assets and Liabilities Management Corporation"
    },
    "answer": "B",
    "explanation": "Section 4 of RA 9136 defines the term 'Distribution of Electricity' exactly as: 'The conveyance of electric power by a distribution utility through its distribution system pursuant to the provisions of this Act.'",
    "id": 8
  },
  {
    "difficulty": "easy",
    "category": "Definitions",
    "question": "Under Section 4 of EPIRA, what term is defined as: \"Any electric cooperative, private corporation, government-owned utility or existing local government unit which has an exclusive franchise to operate a distribution system.\"?",
    "options": {
      "A": "Distribution Utility",
      "B": "Isolated Distribution System",
      "C": "Inter-Class Cross Subsidy",
      "D": "Restructuring"
    },
    "answer": "A",
    "explanation": "Section 4 of RA 9136 defines the term 'Distribution Utility' exactly as: 'Any electric cooperative, private corporation, government-owned utility or existing local government unit which has an exclusive franchise to operate a distribution system.'",
    "id": 9
  },
  {
    "difficulty": "easy",
    "category": "Definitions",
    "question": "Under Section 4 of EPIRA, what term is defined as: \"A distribution utility organized pursuant to Presidential Decree No. 269, as amended, or as otherwise provided in this Act.\"?",
    "options": {
      "A": "Demand Side Management",
      "B": "Electric Cooperative",
      "C": "Transmission Charge",
      "D": "Subtransmission Assets"
    },
    "answer": "B",
    "explanation": "Section 4 of RA 9136 defines the term 'Electric Cooperative' exactly as: 'A distribution utility organized pursuant to Presidential Decree No. 269, as amended, or as otherwise provided in this Act.'",
    "id": 10
  },
  {
    "difficulty": "easy",
    "category": "Definitions",
    "question": "Under Section 4 of EPIRA, what term is defined as: \"Any person or entity engaged in the generation, transmission, distribution or supply of electricity.\"?",
    "options": {
      "A": "Privatization",
      "B": "Intra-Regional Grid Cross Subsidy",
      "C": "Central Dispatch",
      "D": "Electric Power Industry Participant"
    },
    "answer": "D",
    "explanation": "Section 4 of RA 9136 defines the term 'Electric Power Industry Participant' exactly as: 'Any person or entity engaged in the generation, transmission, distribution or supply of electricity.'",
    "id": 11
  },
  {
    "difficulty": "easy",
    "category": "Definitions",
    "question": "Under Section 4 of EPIRA, what term is defined as: \"Any person or entity requiring the supply and delivery of electricity for its own use.\"?",
    "options": {
      "A": "Open Access",
      "B": "Ancillary Services",
      "C": "Grid Code",
      "D": "End-user"
    },
    "answer": "D",
    "explanation": "Section 4 of RA 9136 defines the term 'End-user' exactly as: 'Any person or entity requiring the supply and delivery of electricity for its own use.'",
    "id": 12
  },
  {
    "difficulty": "easy",
    "category": "Definitions",
    "question": "Under Section 4 of EPIRA, what term is defined as: \"The independent, quasi-judicial regulatory body created under Executive Order No. 172, as amended, which was replaced by the ERC.\"?",
    "options": {
      "A": "Retail Rate",
      "B": "National Electrification Administration",
      "C": "Energy Regulatory Board",
      "D": "Commission"
    },
    "answer": "C",
    "explanation": "Section 4 of RA 9136 defines the term 'Energy Regulatory Board' exactly as: 'The independent, quasi-judicial regulatory body created under Executive Order No. 172, as amended, which was replaced by the ERC.'",
    "id": 13
  },
  {
    "difficulty": "easy",
    "category": "Definitions",
    "question": "Under Section 4 of EPIRA, what term is defined as: \"The regulatory agency created under Section 38 of the EPIRA Act.\"?",
    "options": {
      "A": "Transmission Charge",
      "B": "Inter-Regional Grid Cross Subsidy",
      "C": "Distribution of Electricity",
      "D": "Energy Regulatory Commission"
    },
    "answer": "D",
    "explanation": "Section 4 of RA 9136 defines the term 'Energy Regulatory Commission' exactly as: 'The regulatory agency created under Section 38 of the EPIRA Act.'",
    "id": 14
  },
  {
    "difficulty": "easy",
    "category": "Definitions",
    "question": "Under Section 4 of EPIRA, what term is defined as: \"A geographical area exclusively assigned or granted to a distribution utility for distribution of electricity.\"?",
    "options": {
      "A": "Stranded Debts of NPC",
      "B": "Co-Generation Facility",
      "C": "Franchise Area",
      "D": "Supply of Electricity"
    },
    "answer": "C",
    "explanation": "Section 4 of RA 9136 defines the term 'Franchise Area' exactly as: 'A geographical area exclusively assigned or granted to a distribution utility for distribution of electricity.'",
    "id": 15
  },
  {
    "difficulty": "easy",
    "category": "Definitions",
    "question": "Under Section 4 of EPIRA, what term is defined as: \"Any person or entity authorized by the ERC to operate facilities used in the generation of electricity.\"?",
    "options": {
      "A": "Generation Company",
      "B": "Power Sector Assets and Liabilities Management Corporation",
      "C": "Universal Charge",
      "D": "Energy Regulatory Commission"
    },
    "answer": "A",
    "explanation": "Section 4 of RA 9136 defines the term 'Generation Company' exactly as: 'Any person or entity authorized by the ERC to operate facilities used in the generation of electricity.'",
    "id": 16
  },
  {
    "difficulty": "easy",
    "category": "Definitions",
    "question": "Under Section 4 of EPIRA, what term is defined as: \"The production of electricity by a generation company or a co-generation facility pursuant to the provisions of this Act.\"?",
    "options": {
      "A": "Transmission Development Plan",
      "B": "Captive Market",
      "C": "Generation of Electricity",
      "D": "Commission"
    },
    "answer": "C",
    "explanation": "Section 4 of RA 9136 defines the term 'Generation of Electricity' exactly as: 'The production of electricity by a generation company or a co-generation facility pursuant to the provisions of this Act.'",
    "id": 17
  },
  {
    "difficulty": "easy",
    "category": "Definitions",
    "question": "Under Section 4 of EPIRA, what term is defined as: \"The high voltage backbone system of interconnected transmission lines, substations and related facilities.\"?",
    "options": {
      "A": "Grid",
      "B": "Central Dispatch",
      "C": "Philippine Energy Plan",
      "D": "Distribution Wheeling Charge"
    },
    "answer": "A",
    "explanation": "Section 4 of RA 9136 defines the term 'Grid' exactly as: 'The high voltage backbone system of interconnected transmission lines, substations and related facilities.'",
    "id": 18
  },
  {
    "difficulty": "easy",
    "category": "Definitions",
    "question": "Under Section 4 of EPIRA, what term is defined as: \"An existing power generating entity which is not owned by NPC.\"?",
    "options": {
      "A": "Inter-Regional Grid Cross Subsidy",
      "B": "Customer Service Charge",
      "C": "Independent Power Producer",
      "D": "Electric Cooperative"
    },
    "answer": "C",
    "explanation": "Section 4 of RA 9136 defines the term 'Independent Power Producer' exactly as: 'An existing power generating entity which is not owned by NPC.'",
    "id": 19
  },
  {
    "difficulty": "easy",
    "category": "Definitions",
    "question": "Under Section 4 of EPIRA, what term is defined as: \"The subsidized rate given to low-income captive market end-users who cannot afford to pay at full cost.\"?",
    "options": {
      "A": "Energy Regulatory Commission",
      "B": "Lifeline Rate",
      "C": "Distribution System",
      "D": "Power Sector Assets and Liabilities Management Corporation"
    },
    "answer": "B",
    "explanation": "Section 4 of RA 9136 defines the term 'Lifeline Rate' exactly as: 'The subsidized rate given to low-income captive market end-users who cannot afford to pay at full cost.'",
    "id": 20
  },
  {
    "difficulty": "easy",
    "category": "Definitions",
    "question": "Under Section 4 of EPIRA, what term is defined as: \"The government agency created under Presidential Decree No. 269, as amended, whose mandate is expanded under EPIRA.\"?",
    "options": {
      "A": "Grid",
      "B": "Restructuring",
      "C": "Demand Side Management",
      "D": "National Electrification Administration"
    },
    "answer": "D",
    "explanation": "Section 4 of RA 9136 defines the term 'National Electrification Administration' exactly as: 'The government agency created under Presidential Decree No. 269, as amended, whose mandate is expanded under EPIRA.'",
    "id": 21
  },
  {
    "difficulty": "easy",
    "category": "Definitions",
    "question": "Under Section 4 of EPIRA, what term is defined as: \"The government corporation created under Republic Act No. 6395, as amended.\"?",
    "options": {
      "A": "National Power Corporation",
      "B": "Central Dispatch",
      "C": "Grid Code",
      "D": "Electric Cooperative"
    },
    "answer": "A",
    "explanation": "Section 4 of RA 9136 defines the term 'National Power Corporation' exactly as: 'The government corporation created under Republic Act No. 6395, as amended.'",
    "id": 22
  },
  {
    "difficulty": "easy",
    "category": "Definitions",
    "question": "Under Section 4 of EPIRA, what term is defined as: \"The corporation organized pursuant to this Act to acquire all the transmission assets of the NPC.\"?",
    "options": {
      "A": "Distribution of Electricity",
      "B": "National Transmission Corporation",
      "C": "Transmission of Electricity",
      "D": "Ancillary Services"
    },
    "answer": "B",
    "explanation": "Section 4 of RA 9136 defines the term 'National Transmission Corporation' exactly as: 'The corporation organized pursuant to this Act to acquire all the transmission assets of the NPC.'",
    "id": 23
  },
  {
    "difficulty": "easy",
    "category": "Definitions",
    "question": "Under Section 4 of EPIRA, what term is defined as: \"The overall energy program formulated and updated yearly by the DOE and submitted to Congress.\"?",
    "options": {
      "A": "Commission",
      "B": "Philippine Energy Plan",
      "C": "Co-Generation Facility",
      "D": "Energy Regulatory Commission"
    },
    "answer": "B",
    "explanation": "Section 4 of RA 9136 defines the term 'Philippine Energy Plan' exactly as: 'The overall energy program formulated and updated yearly by the DOE and submitted to Congress.'",
    "id": 24
  },
  {
    "difficulty": "easy",
    "category": "Definitions",
    "question": "Under Section 4 of EPIRA, what term is defined as: \"The corporation created pursuant to Section 49 of the Act.\"?",
    "options": {
      "A": "Distribution Utility",
      "B": "Contestable Market",
      "C": "Power Sector Assets and Liabilities Management Corporation",
      "D": "National Electrification Administration"
    },
    "answer": "C",
    "explanation": "Section 4 of RA 9136 defines the term 'Power Sector Assets and Liabilities Management Corporation' exactly as: 'The corporation created pursuant to Section 49 of the Act.'",
    "id": 25
  },
  {
    "difficulty": "easy",
    "category": "Definitions",
    "question": "Under Section 4 of EPIRA, what term is defined as: \"The sale, disposition, change and transfer of ownership and control of assets and IPP contracts from the Government or a government corporation to a private person or entity.\"?",
    "options": {
      "A": "Power Development Program",
      "B": "Distribution of Electricity",
      "C": "Inter-Class Cross Subsidy",
      "D": "Privatization"
    },
    "answer": "D",
    "explanation": "Section 4 of RA 9136 defines the term 'Privatization' exactly as: 'The sale, disposition, change and transfer of ownership and control of assets and IPP contracts from the Government or a government corporation to a private person or entity.'",
    "id": 26
  },
  {
    "difficulty": "easy",
    "category": "Definitions",
    "question": "Under Section 4 of EPIRA, what term is defined as: \"Energy resources that do not have an upper limit on the total quantity to be used, such as biomass, solar, wind, hydro and ocean energy.\"?",
    "options": {
      "A": "Open Access",
      "B": "Independent Power Producer",
      "C": "Renewable Energy Resources",
      "D": "Department of Finance"
    },
    "answer": "C",
    "explanation": "Section 4 of RA 9136 defines the term 'Renewable Energy Resources' exactly as: 'Energy resources that do not have an upper limit on the total quantity to be used, such as biomass, solar, wind, hydro and ocean energy.'",
    "id": 27
  },
  {
    "difficulty": "easy",
    "category": "Definitions",
    "question": "Under Section 4 of EPIRA, what term is defined as: \"The total price paid by end-users consisting of the charges for generation, transmission, distribution, supply and other related charges for electric service.\"?",
    "options": {
      "A": "Franchise Area",
      "B": "IPP Administrator",
      "C": "Distribution Utility",
      "D": "Retail Rate"
    },
    "answer": "D",
    "explanation": "Section 4 of RA 9136 defines the term 'Retail Rate' exactly as: 'The total price paid by end-users consisting of the charges for generation, transmission, distribution, supply and other related charges for electric service.'",
    "id": 28
  },
  {
    "difficulty": "easy",
    "category": "Definitions",
    "question": "Under Section 4 of EPIRA, what term is defined as: \"The functional unit of NPC created to pursue missionary electrification function.\"?",
    "options": {
      "A": "Department of Energy",
      "B": "Supplier's Charge",
      "C": "Universal Charge",
      "D": "Small Power Utilities Group"
    },
    "answer": "D",
    "explanation": "Section 4 of RA 9136 defines the term 'Small Power Utilities Group' exactly as: 'The functional unit of NPC created to pursue missionary electrification function.'",
    "id": 29
  },
  {
    "difficulty": "easy",
    "category": "Definitions",
    "question": "Under Section 4 of EPIRA, what term is defined as: \"Any person or entity authorized by the ERC to sell, broker, market or aggregate electricity to the end-users.\"?",
    "options": {
      "A": "Inter-Regional Grid Cross Subsidy",
      "B": "Demand Side Management",
      "C": "Distribution of Electricity",
      "D": "Supplier"
    },
    "answer": "D",
    "explanation": "Section 4 of RA 9136 defines the term 'Supplier' exactly as: 'Any person or entity authorized by the ERC to sell, broker, market or aggregate electricity to the end-users.'",
    "id": 30
  },
  {
    "difficulty": "easy",
    "category": "Definitions",
    "question": "Under Section 4 of EPIRA, what term is defined as: \"The regulated cost or charges for the use of a transmission system which may include the availment of ancillary services.\"?",
    "options": {
      "A": "Commission",
      "B": "Distribution of Electricity",
      "C": "Demand Side Management",
      "D": "Transmission Charge"
    },
    "answer": "D",
    "explanation": "Section 4 of RA 9136 defines the term 'Transmission Charge' exactly as: 'The regulated cost or charges for the use of a transmission system which may include the availment of ancillary services.'",
    "id": 31
  },
  {
    "difficulty": "easy",
    "category": "Definitions",
    "question": "Under Section 4 of EPIRA, what term is defined as: \"The conveyance of electricity through the high voltage backbone system.\"?",
    "options": {
      "A": "Transmission of Electricity",
      "B": "Contestable Market",
      "C": "Stranded contract costs of NPC or DU",
      "D": "Generation of Electricity"
    },
    "answer": "A",
    "explanation": "Section 4 of RA 9136 defines the term 'Transmission of Electricity' exactly as: 'The conveyance of electricity through the high voltage backbone system.'",
    "id": 32
  },
  {
    "difficulty": "easy",
    "category": "Definitions",
    "question": "Under Section 4 of EPIRA, what term is defined as: \"The charge, if any, imposed for the recovery of the stranded cost and other purposes pursuant to Section 34 of the Act.\"?",
    "options": {
      "A": "Supply of Electricity",
      "B": "Universal Charge",
      "C": "Grid",
      "D": "IPP Administrator"
    },
    "answer": "B",
    "explanation": "Section 4 of RA 9136 defines the term 'Universal Charge' exactly as: 'The charge, if any, imposed for the recovery of the stranded cost and other purposes pursuant to Section 34 of the Act.'",
    "id": 33
  },
  {
    "difficulty": "easy",
    "category": "Acronyms",
    "question": "In the Philippine power sector under EPIRA, what does the acronym 'WESM' stand for?",
    "options": {
      "A": "Wholesale Electricity Spot Market",
      "B": "Federal WESM Department",
      "C": "National WESM Agency",
      "D": "Philippine WESM Board"
    },
    "answer": "A",
    "explanation": "The acronym WESM stands for Wholesale Electricity Spot Market under the EPIRA framework.",
    "id": 34
  },
  {
    "difficulty": "easy",
    "category": "Acronyms",
    "question": "In the Philippine power sector under EPIRA, what does the acronym 'ERC' stand for?",
    "options": {
      "A": "Energy Regulatory Commission",
      "B": "Philippine ERC Board",
      "C": "National ERC Agency",
      "D": "Federal ERC Department"
    },
    "answer": "A",
    "explanation": "The acronym ERC stands for Energy Regulatory Commission under the EPIRA framework.",
    "id": 35
  },
  {
    "difficulty": "easy",
    "category": "Acronyms",
    "question": "In the Philippine power sector under EPIRA, what does the acronym 'TRANSCO' stand for?",
    "options": {
      "A": "Philippine TRANSCO Board",
      "B": "National Transmission Corporation",
      "C": "Federal TRANSCO Department",
      "D": "National TRANSCO Agency"
    },
    "answer": "B",
    "explanation": "The acronym TRANSCO stands for National Transmission Corporation under the EPIRA framework.",
    "id": 36
  },
  {
    "difficulty": "easy",
    "category": "Acronyms",
    "question": "In the Philippine power sector under EPIRA, what does the acronym 'PSALM' stand for?",
    "options": {
      "A": "Federal PSALM Department",
      "B": "Power Sector Assets and Liabilities Management Corporation",
      "C": "Philippine PSALM Board",
      "D": "National PSALM Agency"
    },
    "answer": "B",
    "explanation": "The acronym PSALM stands for Power Sector Assets and Liabilities Management Corporation under the EPIRA framework.",
    "id": 37
  },
  {
    "difficulty": "easy",
    "category": "Acronyms",
    "question": "In the Philippine power sector under EPIRA, what does the acronym 'SPUG' stand for?",
    "options": {
      "A": "Federal SPUG Department",
      "B": "Philippine SPUG Board",
      "C": "Small Power Utilities Group",
      "D": "National SPUG Agency"
    },
    "answer": "C",
    "explanation": "The acronym SPUG stands for Small Power Utilities Group under the EPIRA framework.",
    "id": 38
  },
  {
    "difficulty": "easy",
    "category": "Acronyms",
    "question": "In the Philippine power sector under EPIRA, what does the acronym 'NEA' stand for?",
    "options": {
      "A": "Philippine NEA Board",
      "B": "Federal NEA Department",
      "C": "National Electrification Administration",
      "D": "National NEA Agency"
    },
    "answer": "C",
    "explanation": "The acronym NEA stands for National Electrification Administration under the EPIRA framework.",
    "id": 39
  },
  {
    "difficulty": "easy",
    "category": "Acronyms",
    "question": "In the Philippine power sector under EPIRA, what does the acronym 'NPC' stand for?",
    "options": {
      "A": "National NPC Agency",
      "B": "National Power Corporation",
      "C": "Philippine NPC Board",
      "D": "Federal NPC Department"
    },
    "answer": "B",
    "explanation": "The acronym NPC stands for National Power Corporation under the EPIRA framework.",
    "id": 40
  },
  {
    "difficulty": "easy",
    "category": "Acronyms",
    "question": "In the Philippine power sector under EPIRA, what does the acronym 'JCPC' stand for?",
    "options": {
      "A": "Joint Congressional Power Commission",
      "B": "Federal JCPC Department",
      "C": "Philippine JCPC Board",
      "D": "National JCPC Agency"
    },
    "answer": "A",
    "explanation": "The acronym JCPC stands for Joint Congressional Power Commission under the EPIRA framework.",
    "id": 41
  },
  {
    "difficulty": "easy",
    "category": "Acronyms",
    "question": "In the Philippine power sector under EPIRA, what does the acronym 'PEP' stand for?",
    "options": {
      "A": "Philippine Energy Plan",
      "B": "Philippine PEP Board",
      "C": "Federal PEP Department",
      "D": "National PEP Agency"
    },
    "answer": "A",
    "explanation": "The acronym PEP stands for Philippine Energy Plan under the EPIRA framework.",
    "id": 42
  },
  {
    "difficulty": "easy",
    "category": "Acronyms",
    "question": "In the Philippine power sector under EPIRA, what does the acronym 'PDP' stand for?",
    "options": {
      "A": "National PDP Agency",
      "B": "Philippine PDP Board",
      "C": "Federal PDP Department",
      "D": "Power Development Program"
    },
    "answer": "D",
    "explanation": "The acronym PDP stands for Power Development Program under the EPIRA framework.",
    "id": 43
  },
  {
    "difficulty": "easy",
    "category": "Acronyms",
    "question": "In the Philippine power sector under EPIRA, what does the acronym 'TDP' stand for?",
    "options": {
      "A": "National TDP Agency",
      "B": "Federal TDP Department",
      "C": "Transmission Development Plan",
      "D": "Philippine TDP Board"
    },
    "answer": "C",
    "explanation": "The acronym TDP stands for Transmission Development Plan under the EPIRA framework.",
    "id": 44
  },
  {
    "difficulty": "easy",
    "category": "Acronyms",
    "question": "In the Philippine power sector under EPIRA, what does the acronym 'COC' stand for?",
    "options": {
      "A": "Philippine COC Board",
      "B": "Federal COC Department",
      "C": "National COC Agency",
      "D": "Certificate of Compliance"
    },
    "answer": "D",
    "explanation": "The acronym COC stands for Certificate of Compliance under the EPIRA framework.",
    "id": 45
  },
  {
    "difficulty": "easy",
    "category": "Acronyms",
    "question": "In the Philippine power sector under EPIRA, what does the acronym 'DSM' stand for?",
    "options": {
      "A": "National DSM Agency",
      "B": "Federal DSM Department",
      "C": "Philippine DSM Board",
      "D": "Demand Side Management"
    },
    "answer": "D",
    "explanation": "The acronym DSM stands for Demand Side Management under the EPIRA framework.",
    "id": 46
  },
  {
    "difficulty": "easy",
    "category": "Acronyms",
    "question": "In the Philippine power sector under EPIRA, what does the acronym 'IPP' stand for?",
    "options": {
      "A": "Federal IPP Department",
      "B": "Philippine IPP Board",
      "C": "Independent Power Producer",
      "D": "National IPP Agency"
    },
    "answer": "C",
    "explanation": "The acronym IPP stands for Independent Power Producer under the EPIRA framework.",
    "id": 47
  },
  {
    "difficulty": "easy",
    "category": "Acronyms",
    "question": "In the Philippine power sector under EPIRA, what does the acronym 'ERB' stand for?",
    "options": {
      "A": "Federal ERB Department",
      "B": "National ERB Agency",
      "C": "Philippine ERB Board",
      "D": "Energy Regulatory Board"
    },
    "answer": "D",
    "explanation": "The acronym ERB stands for Energy Regulatory Board under the EPIRA framework.",
    "id": 48
  },
  {
    "difficulty": "easy",
    "category": "Acronyms",
    "question": "In the Philippine power sector under EPIRA, what does the acronym 'RES' stand for?",
    "options": {
      "A": "Retail Electricity Supplier",
      "B": "Philippine RES Board",
      "C": "Federal RES Department",
      "D": "National RES Agency"
    },
    "answer": "A",
    "explanation": "The acronym RES stands for Retail Electricity Supplier under the EPIRA framework.",
    "id": 49
  },
  {
    "difficulty": "easy",
    "category": "Acronyms",
    "question": "In the Philippine power sector under EPIRA, what does the acronym 'LGU' stand for?",
    "options": {
      "A": "National LGU Agency",
      "B": "Federal LGU Department",
      "C": "Philippine LGU Board",
      "D": "Local Government Unit"
    },
    "answer": "D",
    "explanation": "The acronym LGU stands for Local Government Unit under the EPIRA framework.",
    "id": 50
  },
  {
    "difficulty": "easy",
    "category": "Acronyms",
    "question": "In the Philippine power sector under EPIRA, what does the acronym 'DU' stand for?",
    "options": {
      "A": "Federal DU Department",
      "B": "Distribution Utility",
      "C": "National DU Agency",
      "D": "Philippine DU Board"
    },
    "answer": "B",
    "explanation": "The acronym DU stands for Distribution Utility under the EPIRA framework.",
    "id": 51
  },
  {
    "difficulty": "easy",
    "category": "Acronyms",
    "question": "In the Philippine power sector under EPIRA, what does the acronym 'IRR' stand for?",
    "options": {
      "A": "National IRR Agency",
      "B": "Implementing Rules and Regulations",
      "C": "Federal IRR Department",
      "D": "Philippine IRR Board"
    },
    "answer": "B",
    "explanation": "The acronym IRR stands for Implementing Rules and Regulations under the EPIRA framework.",
    "id": 52
  },
  {
    "difficulty": "easy",
    "category": "Acronyms",
    "question": "In the Philippine power sector under EPIRA, what does the acronym 'ECC' stand for?",
    "options": {
      "A": "National ECC Agency",
      "B": "Philippine ECC Board",
      "C": "Environmental Compliance Certificate",
      "D": "Federal ECC Department"
    },
    "answer": "C",
    "explanation": "The acronym ECC stands for Environmental Compliance Certificate under the EPIRA framework.",
    "id": 53
  },
  {
    "difficulty": "easy",
    "category": "State Policies",
    "question": "Under Section 2 of RA 9136, paragraph (a) declares it a policy of the State to do which of the following?",
    "options": {
      "A": "To nationalize all power plants to achieve ensure and accelerate the total electrification of the country",
      "B": "To ban private corporations from participating in ensure and accelerate the total electrification of the country",
      "C": "To ensure and accelerate the total electrification of the country",
      "D": "To subsidize all operations of ensure and accelerate the total electrification of the country"
    },
    "answer": "C",
    "explanation": "Section 2, paragraph (a) of the EPIRA Act declares it a state policy: 'To ensure and accelerate the total electrification of the country'.",
    "id": 54
  },
  {
    "difficulty": "easy",
    "category": "State Policies",
    "question": "Under Section 2 of RA 9136, paragraph (b) declares it a policy of the State to do which of the following?",
    "options": {
      "A": "To ensure the quality, reliability, security and affordability of the supply of electric power",
      "B": "To subsidize all operations of ensure the quality, reliability, security and affordability of the supply of electric power",
      "C": "To nationalize all power plants to achieve ensure the quality, reliability, security and affordability of the supply of electric power",
      "D": "To ban private corporations from participating in ensure the quality, reliability, security and affordability of the supply of electric power"
    },
    "answer": "A",
    "explanation": "Section 2, paragraph (b) of the EPIRA Act declares it a state policy: 'To ensure the quality, reliability, security and affordability of the supply of electric power'.",
    "id": 55
  },
  {
    "difficulty": "easy",
    "category": "State Policies",
    "question": "Under Section 2 of RA 9136, paragraph (c) declares it a policy of the State to do which of the following?",
    "options": {
      "A": "To subsidize all operations of ensure transparent and reasonable prices of electricity in a regime of free and fair competition",
      "B": "To ensure transparent and reasonable prices of electricity in a regime of free and fair competition",
      "C": "To ban private corporations from participating in ensure transparent and reasonable prices of electricity in a regime of free and fair competition",
      "D": "To nationalize all power plants to achieve ensure transparent and reasonable prices of electricity in a regime of free and fair competition"
    },
    "answer": "B",
    "explanation": "Section 2, paragraph (c) of the EPIRA Act declares it a state policy: 'To ensure transparent and reasonable prices of electricity in a regime of free and fair competition'.",
    "id": 56
  },
  {
    "difficulty": "easy",
    "category": "State Policies",
    "question": "Under Section 2 of RA 9136, paragraph (d) declares it a policy of the State to do which of the following?",
    "options": {
      "A": "To nationalize all power plants to achieve enhance the inflow of private capital and broaden the ownership base of the power sector",
      "B": "To subsidize all operations of enhance the inflow of private capital and broaden the ownership base of the power sector",
      "C": "To enhance the inflow of private capital and broaden the ownership base of the power sector",
      "D": "To ban private corporations from participating in enhance the inflow of private capital and broaden the ownership base of the power sector"
    },
    "answer": "C",
    "explanation": "Section 2, paragraph (d) of the EPIRA Act declares it a state policy: 'To enhance the inflow of private capital and broaden the ownership base of the power sector'.",
    "id": 57
  },
  {
    "difficulty": "easy",
    "category": "State Policies",
    "question": "Under Section 2 of RA 9136, paragraph (e) declares it a policy of the State to do which of the following?",
    "options": {
      "A": "To nationalize all power plants to achieve ensure fair and non-discriminatory treatment of public and private sector entities",
      "B": "To ensure fair and non-discriminatory treatment of public and private sector entities",
      "C": "To subsidize all operations of ensure fair and non-discriminatory treatment of public and private sector entities",
      "D": "To ban private corporations from participating in ensure fair and non-discriminatory treatment of public and private sector entities"
    },
    "answer": "B",
    "explanation": "Section 2, paragraph (e) of the EPIRA Act declares it a state policy: 'To ensure fair and non-discriminatory treatment of public and private sector entities'.",
    "id": 58
  },
  {
    "difficulty": "easy",
    "category": "State Policies",
    "question": "Under Section 2 of RA 9136, paragraph (f) declares it a policy of the State to do which of the following?",
    "options": {
      "A": "To nationalize all power plants to achieve protect the public interest as it is affected by the rates and services of electric utilities",
      "B": "To protect the public interest as it is affected by the rates and services of electric utilities",
      "C": "To subsidize all operations of protect the public interest as it is affected by the rates and services of electric utilities",
      "D": "To ban private corporations from participating in protect the public interest as it is affected by the rates and services of electric utilities"
    },
    "answer": "B",
    "explanation": "Section 2, paragraph (f) of the EPIRA Act declares it a state policy: 'To protect the public interest as it is affected by the rates and services of electric utilities'.",
    "id": 59
  },
  {
    "difficulty": "easy",
    "category": "State Policies",
    "question": "Under Section 2 of RA 9136, paragraph (g) declares it a policy of the State to do which of the following?",
    "options": {
      "A": "To ban private corporations from participating in assure socially and environmentally compatible energy sources and infrastructure",
      "B": "To subsidize all operations of assure socially and environmentally compatible energy sources and infrastructure",
      "C": "To assure socially and environmentally compatible energy sources and infrastructure",
      "D": "To nationalize all power plants to achieve assure socially and environmentally compatible energy sources and infrastructure"
    },
    "answer": "C",
    "explanation": "Section 2, paragraph (g) of the EPIRA Act declares it a state policy: 'To assure socially and environmentally compatible energy sources and infrastructure'.",
    "id": 60
  },
  {
    "difficulty": "easy",
    "category": "State Policies",
    "question": "Under Section 2 of RA 9136, paragraph (h) declares it a policy of the State to do which of the following?",
    "options": {
      "A": "To nationalize all power plants to achieve promote the utilization of indigenous and new and renewable energy resources",
      "B": "To subsidize all operations of promote the utilization of indigenous and new and renewable energy resources",
      "C": "To ban private corporations from participating in promote the utilization of indigenous and new and renewable energy resources",
      "D": "To promote the utilization of indigenous and new and renewable energy resources"
    },
    "answer": "D",
    "explanation": "Section 2, paragraph (h) of the EPIRA Act declares it a state policy: 'To promote the utilization of indigenous and new and renewable energy resources'.",
    "id": 61
  },
  {
    "difficulty": "easy",
    "category": "State Policies",
    "question": "Under Section 2 of RA 9136, paragraph (i) declares it a policy of the State to do which of the following?",
    "options": {
      "A": "To ban private corporations from participating in provide for an orderly and transparent privatization of the NPC assets and liabilities",
      "B": "To provide for an orderly and transparent privatization of the NPC assets and liabilities",
      "C": "To nationalize all power plants to achieve provide for an orderly and transparent privatization of the NPC assets and liabilities",
      "D": "To subsidize all operations of provide for an orderly and transparent privatization of the NPC assets and liabilities"
    },
    "answer": "B",
    "explanation": "Section 2, paragraph (i) of the EPIRA Act declares it a state policy: 'To provide for an orderly and transparent privatization of the NPC assets and liabilities'.",
    "id": 62
  },
  {
    "difficulty": "easy",
    "category": "State Policies",
    "question": "Under Section 2 of RA 9136, paragraph (j) declares it a policy of the State to do which of the following?",
    "options": {
      "A": "To establish a strong and purely independent regulatory body and system",
      "B": "To subsidize all operations of establish a strong and purely independent regulatory body and system",
      "C": "To ban private corporations from participating in establish a strong and purely independent regulatory body and system",
      "D": "To nationalize all power plants to achieve establish a strong and purely independent regulatory body and system"
    },
    "answer": "A",
    "explanation": "Section 2, paragraph (j) of the EPIRA Act declares it a state policy: 'To establish a strong and purely independent regulatory body and system'.",
    "id": 63
  },
  {
    "difficulty": "easy",
    "category": "State Policies",
    "question": "Under Section 2 of RA 9136, paragraph (k) declares it a policy of the State to do which of the following?",
    "options": {
      "A": "To subsidize all operations of encourage the efficient use of energy and other modalities of demand side management",
      "B": "To encourage the efficient use of energy and other modalities of demand side management",
      "C": "To nationalize all power plants to achieve encourage the efficient use of energy and other modalities of demand side management",
      "D": "To ban private corporations from participating in encourage the efficient use of energy and other modalities of demand side management"
    },
    "answer": "B",
    "explanation": "Section 2, paragraph (k) of the EPIRA Act declares it a state policy: 'To encourage the efficient use of energy and other modalities of demand side management'.",
    "id": 64
  },
  {
    "difficulty": "easy",
    "category": "Section Reference",
    "question": "Which specific section of the Electric Power Industry Reform Act of 2001 (EPIRA) details the provisions for 'Short Title'?",
    "options": {
      "A": "Section 1",
      "B": "Section 6",
      "C": "Section 8",
      "D": "Section 4"
    },
    "answer": "A",
    "explanation": "The provision for 'Short Title' is specifically outlined in Section 1 of Republic Act No. 9136.",
    "id": 65
  },
  {
    "difficulty": "easy",
    "category": "Section Reference",
    "question": "Which specific section of the Electric Power Industry Reform Act of 2001 (EPIRA) details the provisions for 'Declaration of Policy'?",
    "options": {
      "A": "Section 2",
      "B": "Section 9",
      "C": "Section 7",
      "D": "Section 5"
    },
    "answer": "A",
    "explanation": "The provision for 'Declaration of Policy' is specifically outlined in Section 2 of Republic Act No. 9136.",
    "id": 66
  },
  {
    "difficulty": "easy",
    "category": "Sector Structure",
    "question": "Is the generation of electricity considered a public utility operation under Section 6?",
    "options": {
      "A": "Yes, all generation companies are public utilities and need a legislative franchise",
      "B": "No, but it is owned and run exclusively by the government",
      "C": "No, power generation is not a public utility and does not require a national franchise",
      "D": "Yes, but only for fossil-fuel based generators"
    },
    "answer": "C",
    "explanation": "Section 6 of EPIRA explicitly states that generation of electricity is not a public utility operation.",
    "id": 67
  },
  {
    "difficulty": "easy",
    "category": "Sector Structure",
    "question": "Which entity has the authority to issue Certificates of Compliance (COC) for power plants under Section 6?",
    "options": {
      "A": "National Power Corporation (NPC)",
      "B": "Energy Regulatory Commission (ERC)",
      "C": "Department of Energy (DOE)",
      "D": "National Electrification Administration (NEA)"
    },
    "answer": "B",
    "explanation": "Under Section 6, a generation company must secure a COC from the ERC before commercial operations.",
    "id": 68
  },
  {
    "difficulty": "easy",
    "category": "Sector Structure",
    "question": "Is the transmission of electricity considered a public utility operation under Section 7?",
    "options": {
      "A": "Yes, but only for Visayas and Mindanao island grids",
      "B": "Yes, transmission is a public utility and requires a congressional franchise",
      "C": "No, it is run as a private cooperative of generation companies",
      "D": "No, transmission is a deregulated and fully competitive market"
    },
    "answer": "B",
    "explanation": "Section 7 of EPIRA declares that transmission of electricity is a public utility operation.",
    "id": 69
  },
  {
    "difficulty": "easy",
    "category": "Sector Structure",
    "question": "Which corporation was organized to assume the transmission assets of the NPC under Section 8?",
    "options": {
      "A": "Manila Electric Company (MERALCO)",
      "B": "PSALM Corporation",
      "C": "SPUG",
      "D": "TRANSCO (National Transmission Corporation)"
    },
    "answer": "D",
    "explanation": "Section 8 of EPIRA creates TRANSCO to assume the transmission assets of NPC.",
    "id": 70
  },
  {
    "difficulty": "easy",
    "category": "Sector Structure",
    "question": "Which sector of the electric industry is a public utility and operates the local wires connecting end-users to the grid?",
    "options": {
      "A": "Transmission Sector",
      "B": "Supply Sector",
      "C": "Generation Sector",
      "D": "Distribution Sector"
    },
    "answer": "D",
    "explanation": "The distribution of electricity is a public utility operation under Section 12.",
    "id": 71
  },
  {
    "difficulty": "easy",
    "category": "Sector Structure",
    "question": "Under Section 16, which sector is responsible for the retail sale of electricity to end-users in a competitive market?",
    "options": {
      "A": "Generation Sector",
      "B": "Distribution Sector",
      "C": "Supply Sector",
      "D": "Transmission Sector"
    },
    "answer": "C",
    "explanation": "Section 16 details the Supply Sector, where licensed suppliers sell electricity to end-users.",
    "id": 72
  },
  {
    "difficulty": "easy",
    "category": "Sector Structure",
    "question": "Under Section 14, who is responsible for regulating and approving the retail rates charged to the captive market?",
    "options": {
      "A": "Energy Regulatory Commission (ERC)",
      "B": "Local Government Units (LGUs)",
      "C": "Department of Energy (DOE)",
      "D": "National Electrification Administration (NEA)"
    },
    "answer": "A",
    "explanation": "Section 14 mandates that the retail rates of distribution utilities for captive markets are regulated by the ERC.",
    "id": 73
  },
  {
    "difficulty": "easy",
    "category": "Sector Structure",
    "question": "What component in the retail rate is intended for recovering the cost of billing and customer services?",
    "options": {
      "A": "Distribution Wheeling Charge",
      "B": "Transmission Charge",
      "C": "Customer Service Charge",
      "D": "Universal Charge"
    },
    "answer": "C",
    "explanation": "Section 4(i) defines Customer Service Charge for recovering billing, meter reading, and customer service costs.",
    "id": 74
  },
  {
    "difficulty": "easy",
    "category": "Sector Structure",
    "question": "Which body formulated the rules and regulations governing electric utilities in the operation of their distribution systems?",
    "options": {
      "A": "Grid Code",
      "B": "WESM Rules",
      "C": "Distribution Code",
      "D": "Universal Charge Rules"
    },
    "answer": "C",
    "explanation": "Section 4(m) defines the Distribution Code as the compilation of rules governing the distribution systems.",
    "id": 75
  },
  {
    "difficulty": "easy",
    "category": "Sector Structure",
    "question": "Under EPIRA, what is the term for a high-voltage backbone system of interconnected transmission lines?",
    "options": {
      "A": "Subtransmission assets",
      "B": "Grid",
      "C": "Microgrid",
      "D": "Distribution system"
    },
    "answer": "B",
    "explanation": "Section 4(z) defines the Grid as the high-voltage backbone system of interconnected transmission lines and substations.",
    "id": 76
  },
  {
    "difficulty": "easy",
    "category": "Sector Structure",
    "question": "Which document is updated yearly by the DOE to map out the overall energy program of the Philippines?",
    "options": {
      "A": "Grid Code",
      "B": "Transmission Development Plan (TDP)",
      "C": "Philippine Energy Plan (PEP)",
      "D": "Power Development Program (PDP)"
    },
    "answer": "C",
    "explanation": "Section 37 mandates the DOE to update the PEP yearly and submit it to Congress.",
    "id": 77
  },
  {
    "difficulty": "easy",
    "category": "Sector Structure",
    "question": "Which program is formulated yearly by the DOE for managing electricity demand and upgrading power infrastructure?",
    "options": {
      "A": "Philippine Energy Plan (PEP)",
      "B": "Transmission Development Plan (TDP)",
      "C": "Distribution Code",
      "D": "Power Development Program (PDP)"
    },
    "answer": "D",
    "explanation": "Section 4(nn) defines the PDP as the indicative program for electricity demand management and generation upgrades.",
    "id": 78
  },
  {
    "difficulty": "easy",
    "category": "Sector Structure",
    "question": "Which plan is formulated by the DOE and implemented by TRANSCO to expand and maintain the transmission grid?",
    "options": {
      "A": "Transmission Development Plan (TDP)",
      "B": "Philippine Energy Plan (PEP)",
      "C": "Power Development Program (PDP)",
      "D": "Grid Code"
    },
    "answer": "A",
    "explanation": "Section 4(bbb) defines the TDP as the program for managing the transmission system expansion and upgrading.",
    "id": 79
  },
  {
    "difficulty": "easy",
    "category": "Sector Structure",
    "question": "What does 'Open Access' allow qualified participants to do under EPIRA?",
    "options": {
      "A": "Construct power transmission towers without government approval",
      "B": "Sell electricity directly to residential consumers without a license",
      "C": "Generate electricity without securing a COC",
      "D": "Use transmission and distribution lines subject to ERC-approved wheeling rates"
    },
    "answer": "D",
    "explanation": "Section 4(ll) defines Open Access as the system allowing qualified persons to use grid assets upon payment of regulated rates.",
    "id": 80
  },
  {
    "difficulty": "easy",
    "category": "Sector Structure",
    "question": "Which entity has the mandate to administer the Universal Charge special trust fund?",
    "options": {
      "A": "PSALM Corporation",
      "B": "Energy Regulatory Commission (ERC)",
      "C": "National Transmission Corporation (TRANSCO)",
      "D": "Department of Energy (DOE)"
    },
    "answer": "A",
    "explanation": "Section 34 designates the PSALM Corp. as the administrator of the Universal Charge fund.",
    "id": 81
  },
  {
    "difficulty": "easy",
    "category": "Sector Structure",
    "question": "What functional unit of NPC was retained to pursue missionary electrification in off-grid islands?",
    "options": {
      "A": "Small Power Utilities Group (SPUG)",
      "B": "NEA",
      "C": "PSALM Corporation",
      "D": "TRANSCO"
    },
    "answer": "A",
    "explanation": "Section 58 states that NPC shall perform missionary electrification through its Small Power Utilities Group (SPUG).",
    "id": 82
  },
  {
    "difficulty": "easy",
    "category": "Sector Structure",
    "question": "Which government agency oversees the operations of electric cooperatives?",
    "options": {
      "A": "PSALM Corporation",
      "B": "Energy Regulatory Commission (ERC)",
      "C": "National Electrification Administration (NEA)",
      "D": "Department of Energy (DOE)"
    },
    "answer": "C",
    "explanation": "Section 60 outlines the expanded role of NEA in assisting and overseeing electric cooperatives.",
    "id": 83
  },
  {
    "difficulty": "easy",
    "category": "Sector Structure",
    "question": "What is the primary role of the Joint Congressional Power Commission (JCPC) under EPIRA?",
    "options": {
      "A": "To manage the privatization of NPC's assets",
      "B": "To operate the WESM spot market",
      "C": "To oversee the implementation of the EPIRA Act",
      "D": "To regulate electricity rates and wheeling charges"
    },
    "answer": "C",
    "explanation": "Section 62 establishes the JCPC to monitor and oversee the implementation of the EPIRA Act.",
    "id": 84
  },
  {
    "difficulty": "easy",
    "category": "Sector Structure",
    "question": "Under Section 74, what is the term for subsidies between commercial/industrial users and residential users?",
    "options": {
      "A": "Intra-Regional Grid Cross Subsidy",
      "B": "Inter-Regional Grid Cross Subsidy",
      "C": "Universal Charge Subsidy",
      "D": "Inter-Class Cross Subsidy"
    },
    "answer": "D",
    "explanation": "Section 4(cc) defines Inter-Class Cross Subsidy as amounts charged to industrial/commercial users to reduce rates of residential/captive users.",
    "id": 85
  },
  {
    "difficulty": "easy",
    "category": "Sector Structure",
    "question": "What is the primary purpose of restructuring the electric power industry under Section 3?",
    "options": {
      "A": "To nationalize all private power plants",
      "B": "To allow the government to fix retail rates",
      "C": "To eliminate the use of renewable energy",
      "D": "To introduce competition, efficiency, and consumer choice"
    },
    "answer": "D",
    "explanation": "Section 3 states that restructuring provides a framework for privatization, transition to competition, and efficiency.",
    "id": 86
  },
  {
    "difficulty": "easy",
    "category": "General Knowledge",
    "question": "What is the main objective of the Grid Code under Section 25?",
    "options": {
      "A": "To ensure safe, reliable and high-quality operation of the transmission backbone grid",
      "B": "To list the residential customer billing codes",
      "C": "To define the qualifications of the DOE Secretary",
      "D": "To deregulate power generation rates"
    },
    "answer": "A",
    "explanation": "The Grid Code establishes technical standards for grid connection and safety (Sec 25).",
    "id": 87
  },
  {
    "difficulty": "easy",
    "category": "General Knowledge",
    "question": "Who operates the local low-voltage wires connecting households to distribution transformers?",
    "options": {
      "A": "The National Transmission Corporation",
      "B": "Power Sector Assets and Liabilities Management Corporation",
      "C": "Licensed aggregators in WESM",
      "D": "Distribution Utilities or Electric Cooperatives"
    },
    "answer": "D",
    "explanation": "Local distribution networks are operated by franchised DUs or electric cooperatives (Sec 12).",
    "id": 88
  },
  {
    "difficulty": "easy",
    "category": "General Knowledge",
    "question": "What market platform was established by EPIRA for the trading of electricity?",
    "options": {
      "A": "Wholesale Electricity Spot Market (WESM)",
      "B": "Philippine Stock Exchange (PSE)",
      "C": "Department of Energy Trading Room",
      "D": "National Power Exchange Board"
    },
    "answer": "A",
    "explanation": "Section 30 establishes WESM as the platform for trading electricity in the competitive market.",
    "id": 89
  },
  {
    "difficulty": "easy",
    "category": "General Knowledge",
    "question": "Under Section 16, is the supply of electricity to a contestable customer rate-regulated?",
    "options": {
      "A": "Yes, supply rates are capped by Congress",
      "B": "Yes, they are regulated by the Department of Finance",
      "C": "No, supply charges are market-driven and not regulated by the ERC once open access is active",
      "D": "No, but they must be approved by the LGU"
    },
    "answer": "C",
    "explanation": "Once open access is active, supply charges to the contestable market are not rate-regulated (Sec 16).",
    "id": 90
  },
  {
    "difficulty": "easy",
    "category": "General Knowledge",
    "question": "Who is responsible for formulating the annual Transmission Development Plan (TDP)?",
    "options": {
      "A": "The ERC directly",
      "B": "Independent Power Producers Association",
      "C": "TRANSCO, in coordination with the DOE and grid participants",
      "D": "The Joint Congressional Power Commission"
    },
    "answer": "C",
    "explanation": "TDP is formulated by TRANSCO and approved/coordinated by the DOE (Sec 37).",
    "id": 91
  },
  {
    "difficulty": "easy",
    "category": "General Knowledge",
    "question": "Who regulates and approves the high-voltage transmission wheeling rates?",
    "options": {
      "A": "Energy Regulatory Commission (ERC)",
      "B": "National Transmission Corporation (TRANSCO)",
      "C": "Wholesale Electricity Spot Market Operator",
      "D": "Department of Energy (DOE)"
    },
    "answer": "A",
    "explanation": "Section 43 tasks the ERC with regulating and approving transmission rates.",
    "id": 92
  },
  {
    "difficulty": "easy",
    "category": "General Knowledge",
    "question": "Which functional unit is responsible for missionary electrification in remote areas?",
    "options": {
      "A": "TRANSCO's isolated grid division",
      "B": "Department of Energy's solar project board",
      "C": "Small Power Utilities Group (SPUG) of the NPC",
      "D": "NEA's rural cooperative task force"
    },
    "answer": "C",
    "explanation": "NPC-SPUG is responsible for generating power in off-grid missionary areas (Sec 58).",
    "id": 93
  },
  {
    "difficulty": "easy",
    "category": "General Knowledge",
    "question": "Which agency provides financial assistance and oversight to electric cooperatives?",
    "options": {
      "A": "National Electrification Administration (NEA)",
      "B": "PSALM Corporation",
      "C": "Energy Regulatory Commission (ERC)",
      "D": "Department of Energy (DOE)"
    },
    "answer": "A",
    "explanation": "NEA provides oversight and financial support to electric cooperatives (Sec 60).",
    "id": 94
  },
  {
    "difficulty": "easy",
    "category": "General Knowledge",
    "question": "Under what law was the Department of Energy originally created?",
    "options": {
      "A": "Republic Act No. 9136",
      "B": "Presidential Decree No. 269",
      "C": "Republic Act No. 7638",
      "D": "Republic Act No. 6395"
    },
    "answer": "C",
    "explanation": "RA 7638 is the Department of Energy Act, which was amended by EPIRA (Sec 37).",
    "id": 95
  },
  {
    "difficulty": "easy",
    "category": "General Knowledge",
    "question": "What is the primary legislative title of Republic Act No. 9136?",
    "options": {
      "A": "Philippine Energy Sector Restructuring Act",
      "B": "Electric Power Industry Reform Act of 2001",
      "C": "Philippine Grid and Energy Deregulation Act",
      "D": "National Power Corporation Privatization Act"
    },
    "answer": "B",
    "explanation": "RA 9136 is known as the Electric Power Industry Reform Act of 2001 (EPIRA).",
    "id": 96
  },
  {
    "difficulty": "easy",
    "category": "General Knowledge",
    "question": "Under Section 5, which of the following is NOT one of the sectors in the industry?",
    "options": {
      "A": "Logistics Sector",
      "B": "Supply Sector",
      "C": "Transmission Sector",
      "D": "Generation Sector"
    },
    "answer": "A",
    "explanation": "The four sectors are Generation, Transmission, Distribution, and Supply.",
    "id": 97
  },
  {
    "difficulty": "easy",
    "category": "General Knowledge",
    "question": "Which body approves the Certificate of Compliance (COC) for generating facilities?",
    "options": {
      "A": "National Electrification Administration (NEA)",
      "B": "Energy Regulatory Commission (ERC)",
      "C": "Board of Directors of NPC",
      "D": "Department of Energy (DOE)"
    },
    "answer": "B",
    "explanation": "Under Section 6, the ERC approves and issues the COCs for power generators.",
    "id": 98
  },
  {
    "difficulty": "easy",
    "category": "General Knowledge",
    "question": "Is the retail supply of electricity to captive markets rate-regulated?",
    "options": {
      "A": "No, captive rates are determined by municipal councils",
      "B": "Yes, but only for residential customers in urban grids",
      "C": "No, captive rates are determined by spot market bidding hourly",
      "D": "Yes, retail rates for the captive market remain fully regulated by the ERC"
    },
    "answer": "D",
    "explanation": "Retail rates for the captive market remain regulated by the ERC to protect consumers (Sec 14).",
    "id": 99
  },
  {
    "difficulty": "easy",
    "category": "General Knowledge",
    "question": "What is the primary source of funding for NPC-SPUG's missionary electrification operations?",
    "options": {
      "A": "A specific component of the Universal Charge paid by all end-users",
      "B": "Tax revenues from local government units",
      "C": "Direct subsidies from private generators' profits",
      "D": "Loans from national banks"
    },
    "answer": "A",
    "explanation": "NPC-SPUG missionary electrification is funded by the Universal Charge (Sec 34/58).",
    "id": 100
  },
  {
    "difficulty": "medium",
    "category": "Definitions",
    "question": "Under Section 4 of EPIRA, what term is defined as: \"Those services that are necessary to support the transmission of capacity and energy from resources to loads while maintaining reliable operation of the transmission system.\"?",
    "options": {
      "A": "Captive Market",
      "B": "Concession Contract",
      "C": "Ancillary Services",
      "D": "Aggregator"
    },
    "answer": "C",
    "explanation": "Section 4 of RA 9136 defines the term 'Ancillary Services' exactly as: 'Those services that are necessary to support the transmission of capacity and energy from resources to loads while maintaining reliable operation of the transmission system.'",
    "id": 101
  },
  {
    "difficulty": "medium",
    "category": "Definitions",
    "question": "Under Section 4 of EPIRA, what term is defined as: \"The process of issuing direct instructions to electric power industry participants by the grid operator to achieve the economic operation and maintenance of quality, stability, reliability and security of the transmission system.\"?",
    "options": {
      "A": "Restructuring",
      "B": "Isolated Distribution System",
      "C": "Central Dispatch",
      "D": "Open Access"
    },
    "answer": "C",
    "explanation": "Section 4 of RA 9136 defines the term 'Central Dispatch' exactly as: 'The process of issuing direct instructions to electric power industry participants by the grid operator to achieve the economic operation and maintenance of quality, stability, reliability and security of the transmission system.'",
    "id": 102
  },
  {
    "difficulty": "medium",
    "category": "Definitions",
    "question": "Under Section 4 of EPIRA, what term is defined as: \"A facility which produces electrical and/or mechanical energy and forms of useful thermal energy such as heat or steam which are used for industrial, commercial heating or cooling purposes through the sequential use of energy.\"?",
    "options": {
      "A": "Co-Generation Facility",
      "B": "Power Sector Assets and Liabilities Management Corporation",
      "C": "Small Power Utilities Group",
      "D": "Supplier"
    },
    "answer": "A",
    "explanation": "Section 4 of RA 9136 defines the term 'Co-Generation Facility' exactly as: 'A facility which produces electrical and/or mechanical energy and forms of useful thermal energy such as heat or steam which are used for industrial, commercial heating or cooling purposes through the sequential use of energy.'",
    "id": 103
  },
  {
    "difficulty": "medium",
    "category": "Definitions",
    "question": "Under Section 4 of EPIRA, what term is defined as: \"The award by the government to a qualified private entity of the responsibility for financing, operating, expanding, maintaining and managing specific Government-owned assets.\"?",
    "options": {
      "A": "Supplier's Charge",
      "B": "Concession Contract",
      "C": "National Power Corporation",
      "D": "Retail Rate"
    },
    "answer": "B",
    "explanation": "Section 4 of RA 9136 defines the term 'Concession Contract' exactly as: 'The award by the government to a qualified private entity of the responsibility for financing, operating, expanding, maintaining and managing specific Government-owned assets.'",
    "id": 104
  },
  {
    "difficulty": "medium",
    "category": "Definitions",
    "question": "Under Section 4 of EPIRA, what term is defined as: \"Measures undertaken by distribution utilities to encourage end-users in the proper management of their load to achieve efficiency in the utilization of fixed infrastructures in the system.\"?",
    "options": {
      "A": "Distribution of Electricity",
      "B": "Aggregator",
      "C": "Demand Side Management",
      "D": "Department of Finance"
    },
    "answer": "C",
    "explanation": "Section 4 of RA 9136 defines the term 'Demand Side Management' exactly as: 'Measures undertaken by distribution utilities to encourage end-users in the proper management of their load to achieve efficiency in the utilization of fixed infrastructures in the system.'",
    "id": 105
  },
  {
    "difficulty": "medium",
    "category": "Definitions",
    "question": "Under Section 4 of EPIRA, what term is defined as: \"A compilation of rules and regulations governing electric utilities in the operation and maintenance of their distribution systems.\"?",
    "options": {
      "A": "Independent Power Producer",
      "B": "Commission",
      "C": "Distribution Code",
      "D": "Electric Cooperative"
    },
    "answer": "C",
    "explanation": "Section 4 of RA 9136 defines the term 'Distribution Code' exactly as: 'A compilation of rules and regulations governing electric utilities in the operation and maintenance of their distribution systems.'",
    "id": 106
  },
  {
    "difficulty": "medium",
    "category": "Definitions",
    "question": "Under Section 4 of EPIRA, what term is defined as: \"The system of wires and associated facilities belonging to a franchised distribution utility extending between the delivery points on the transmission or subtransmission system or generator connection and the point of connection to the premises of the end-user.\"?",
    "options": {
      "A": "Renewable Energy Resources",
      "B": "Power Development Program",
      "C": "Distribution System",
      "D": "Restructuring"
    },
    "answer": "C",
    "explanation": "Section 4 of RA 9136 defines the term 'Distribution System' exactly as: 'The system of wires and associated facilities belonging to a franchised distribution utility extending between the delivery points on the transmission or subtransmission system or generator connection and the point of connection to the premises of the end-user.'",
    "id": 107
  },
  {
    "difficulty": "medium",
    "category": "Definitions",
    "question": "Under Section 4 of EPIRA, what term is defined as: \"The cost or charge regulated by the ERC for the use of a distribution system and/or the availment of related services.\"?",
    "options": {
      "A": "Distribution Code",
      "B": "Ancillary Services",
      "C": "Distribution Wheeling Charge",
      "D": "Philippine Energy Plan"
    },
    "answer": "C",
    "explanation": "Section 4 of RA 9136 defines the term 'Distribution Wheeling Charge' exactly as: 'The cost or charge regulated by the ERC for the use of a distribution system and/or the availment of related services.'",
    "id": 108
  },
  {
    "difficulty": "medium",
    "category": "Definitions",
    "question": "Under Section 4 of EPIRA, what term is defined as: \"The set of rules and regulations governing the safe and reliable operation, maintenance and development of the high voltage backbone transmission system and its related facilities.\"?",
    "options": {
      "A": "National Electrification Administration",
      "B": "Restructuring",
      "C": "Grid Code",
      "D": "Generation of Electricity"
    },
    "answer": "C",
    "explanation": "Section 4 of RA 9136 defines the term 'Grid Code' exactly as: 'The set of rules and regulations governing the safe and reliable operation, maintenance and development of the high voltage backbone transmission system and its related facilities.'",
    "id": 109
  },
  {
    "difficulty": "medium",
    "category": "Definitions",
    "question": "Under Section 4 of EPIRA, what term is defined as: \"An amount charged by distribution utilities to industrial and commercial end-users as well as to other subsidizing customer sectors in order to reduce electricity rates of other customer sectors such as the residential end-users.\"?",
    "options": {
      "A": "Renewable Energy Resources",
      "B": "Power Development Program",
      "C": "Inter-Class Cross Subsidy",
      "D": "Distribution Utility"
    },
    "answer": "C",
    "explanation": "Section 4 of RA 9136 defines the term 'Inter-Class Cross Subsidy' exactly as: 'An amount charged by distribution utilities to industrial and commercial end-users as well as to other subsidizing customer sectors in order to reduce electricity rates of other customer sectors such as the residential end-users.'",
    "id": 110
  },
  {
    "difficulty": "medium",
    "category": "Definitions",
    "question": "Under Section 4 of EPIRA, what term is defined as: \"Qualified independent entities appointed by PSALM Corporation who shall administer, conserve and manage the contracted energy output of NPC IPP contracts.\"?",
    "options": {
      "A": "National Power Corporation",
      "B": "Generation Company",
      "C": "Contestable Market",
      "D": "IPP Administrator"
    },
    "answer": "D",
    "explanation": "Section 4 of RA 9136 defines the term 'IPP Administrator' exactly as: 'Qualified independent entities appointed by PSALM Corporation who shall administer, conserve and manage the contracted energy output of NPC IPP contracts.'",
    "id": 111
  },
  {
    "difficulty": "medium",
    "category": "Definitions",
    "question": "Under Section 4 of EPIRA, what term is defined as: \"The backbone system of wires and associated facilities not directly connected to the national transmission system.\"?",
    "options": {
      "A": "Franchise Area",
      "B": "Isolated Distribution System",
      "C": "Electric Cooperative",
      "D": "Grid Code"
    },
    "answer": "B",
    "explanation": "Section 4 of RA 9136 defines the term 'Isolated Distribution System' exactly as: 'The backbone system of wires and associated facilities not directly connected to the national transmission system.'",
    "id": 112
  },
  {
    "difficulty": "medium",
    "category": "Definitions",
    "question": "Under Section 4 of EPIRA, what term is defined as: \"The system of allowing any qualified person the use of transmission, and/or distribution system, and associated facilities subject to the payment of retail wheeling rates approved by the ERC.\"?",
    "options": {
      "A": "Retail Rate",
      "B": "Subtransmission Assets",
      "C": "Open Access",
      "D": "Customer Service Charge"
    },
    "answer": "C",
    "explanation": "Section 4 of RA 9136 defines the term 'Open Access' exactly as: 'The system of allowing any qualified person the use of transmission, and/or distribution system, and associated facilities subject to the payment of retail wheeling rates approved by the ERC.'",
    "id": 113
  },
  {
    "difficulty": "medium",
    "category": "Definitions",
    "question": "Under Section 4 of EPIRA, what term is defined as: \"The indicative plan for managing electricity demand through energy-efficient programs and for the upgrading, expansion, rehabilitation, repair and maintenance of power generation and transmission facilities.\"?",
    "options": {
      "A": "Power Sector Assets and Liabilities Management Corporation",
      "B": "Grid Code",
      "C": "Philippine Energy Plan",
      "D": "Power Development Program"
    },
    "answer": "D",
    "explanation": "Section 4 of RA 9136 defines the term 'Power Development Program' exactly as: 'The indicative plan for managing electricity demand through energy-efficient programs and for the upgrading, expansion, rehabilitation, repair and maintenance of power generation and transmission facilities.'",
    "id": 114
  },
  {
    "difficulty": "medium",
    "category": "Definitions",
    "question": "Under Section 4 of EPIRA, what term is defined as: \"The process of reorganizing the electric power industry in order to introduce higher efficiency, greater innovation and end-user choice, exposing it to competitive market forces.\"?",
    "options": {
      "A": "Supplier's Charge",
      "B": "Restructuring",
      "C": "IPP Administrator",
      "D": "Transmission Development Plan"
    },
    "answer": "B",
    "explanation": "Section 4 of RA 9136 defines the term 'Restructuring' exactly as: 'The process of reorganizing the electric power industry in order to introduce higher efficiency, greater innovation and end-user choice, exposing it to competitive market forces.'",
    "id": 115
  },
  {
    "difficulty": "medium",
    "category": "Definitions",
    "question": "Under Section 4 of EPIRA, what term is defined as: \"Facilities related to the power delivery service below the transmission voltages and based on the functional assignment of assets, linking transmission and distribution systems.\"?",
    "options": {
      "A": "Stranded Debts of NPC",
      "B": "Concession Contract",
      "C": "Inter-Class Cross Subsidy",
      "D": "Subtransmission Assets"
    },
    "answer": "D",
    "explanation": "Section 4 of RA 9136 defines the term 'Subtransmission Assets' exactly as: 'Facilities related to the power delivery service below the transmission voltages and based on the functional assignment of assets, linking transmission and distribution systems.'",
    "id": 116
  },
  {
    "difficulty": "medium",
    "category": "Definitions",
    "question": "Under Section 4 of EPIRA, what term is defined as: \"The charge imposed by electricity suppliers for the sale of electricity to end-users, excluding the charges for generation, transmission and distribution wheeling.\"?",
    "options": {
      "A": "Restructuring",
      "B": "Supplier's Charge",
      "C": "Transmission of Electricity",
      "D": "Generation Company"
    },
    "answer": "B",
    "explanation": "Section 4 of RA 9136 defines the term 'Supplier's Charge' exactly as: 'The charge imposed by electricity suppliers for the sale of electricity to end-users, excluding the charges for generation, transmission and distribution wheeling.'",
    "id": 117
  },
  {
    "difficulty": "medium",
    "category": "Definitions",
    "question": "Under Section 4 of EPIRA, what term is defined as: \"The sale of electricity by a party other than a generator or a distributor in the franchise area of a distribution utility using the wires of the distribution utility concerned.\"?",
    "options": {
      "A": "Supply of Electricity",
      "B": "Energy Regulatory Board",
      "C": "Power Development Program",
      "D": "Subtransmission Assets"
    },
    "answer": "A",
    "explanation": "Section 4 of RA 9136 defines the term 'Supply of Electricity' exactly as: 'The sale of electricity by a party other than a generator or a distributor in the franchise area of a distribution utility using the wires of the distribution utility concerned.'",
    "id": 118
  },
  {
    "difficulty": "medium",
    "category": "Definitions",
    "question": "Under Section 4 of EPIRA, what term is defined as: \"The program for managing the transmission system through efficient planning for the expansion, upgrading, rehabilitation, repair and maintenance.\"?",
    "options": {
      "A": "Transmission Development Plan",
      "B": "Generation Company",
      "C": "Lifeline Rate",
      "D": "Distribution Code"
    },
    "answer": "A",
    "explanation": "Section 4 of RA 9136 defines the term 'Transmission Development Plan' exactly as: 'The program for managing the transmission system through efficient planning for the expansion, upgrading, rehabilitation, repair and maintenance.'",
    "id": 119
  },
  {
    "difficulty": "medium",
    "category": "Section Reference",
    "question": "Which specific section of the Electric Power Industry Reform Act of 2001 (EPIRA) details the provisions for 'Scope'?",
    "options": {
      "A": "Section 6",
      "B": "Section 8",
      "C": "Section 10",
      "D": "Section 3"
    },
    "answer": "D",
    "explanation": "The provision for 'Scope' is specifically outlined in Section 3 of Republic Act No. 9136.",
    "id": 120
  },
  {
    "difficulty": "medium",
    "category": "Section Reference",
    "question": "Which specific section of the Electric Power Industry Reform Act of 2001 (EPIRA) details the provisions for 'Definition of Terms'?",
    "options": {
      "A": "Section 9",
      "B": "Section 4",
      "C": "Section 7",
      "D": "Section 11"
    },
    "answer": "B",
    "explanation": "The provision for 'Definition of Terms' is specifically outlined in Section 4 of Republic Act No. 9136.",
    "id": 121
  },
  {
    "difficulty": "medium",
    "category": "Section Reference",
    "question": "Which specific section of the Electric Power Industry Reform Act of 2001 (EPIRA) details the provisions for 'Organization'?",
    "options": {
      "A": "Section 12",
      "B": "Section 5",
      "C": "Section 10",
      "D": "Section 8"
    },
    "answer": "B",
    "explanation": "The provision for 'Organization' is specifically outlined in Section 5 of Republic Act No. 9136.",
    "id": 122
  },
  {
    "difficulty": "medium",
    "category": "Section Reference",
    "question": "Which specific section of the Electric Power Industry Reform Act of 2001 (EPIRA) details the provisions for 'Generation Sector'?",
    "options": {
      "A": "Section 11",
      "B": "Section 9",
      "C": "Section 6",
      "D": "Section 13"
    },
    "answer": "C",
    "explanation": "The provision for 'Generation Sector' is specifically outlined in Section 6 of Republic Act No. 9136.",
    "id": 123
  },
  {
    "difficulty": "medium",
    "category": "Section Reference",
    "question": "Which specific section of the Electric Power Industry Reform Act of 2001 (EPIRA) details the provisions for 'Transmission Sector'?",
    "options": {
      "A": "Section 7",
      "B": "Section 12",
      "C": "Section 10",
      "D": "Section 14"
    },
    "answer": "A",
    "explanation": "The provision for 'Transmission Sector' is specifically outlined in Section 7 of Republic Act No. 9136.",
    "id": 124
  },
  {
    "difficulty": "medium",
    "category": "Section Reference",
    "question": "Which specific section of the Electric Power Industry Reform Act of 2001 (EPIRA) details the provisions for 'Creation of TransCo'?",
    "options": {
      "A": "Section 15",
      "B": "Section 11",
      "C": "Section 13",
      "D": "Section 8"
    },
    "answer": "D",
    "explanation": "The provision for 'Creation of TransCo' is specifically outlined in Section 8 of Republic Act No. 9136.",
    "id": 125
  },
  {
    "difficulty": "medium",
    "category": "Section Reference",
    "question": "Which specific section of the Electric Power Industry Reform Act of 2001 (EPIRA) details the provisions for 'Distribution Sector'?",
    "options": {
      "A": "Section 15",
      "B": "Section 19",
      "C": "Section 12",
      "D": "Section 17"
    },
    "answer": "C",
    "explanation": "The provision for 'Distribution Sector' is specifically outlined in Section 12 of Republic Act No. 9136.",
    "id": 126
  },
  {
    "difficulty": "medium",
    "category": "Section Reference",
    "question": "Which specific section of the Electric Power Industry Reform Act of 2001 (EPIRA) details the provisions for 'Supply Sector'?",
    "options": {
      "A": "Section 16",
      "B": "Section 23",
      "C": "Section 19",
      "D": "Section 21"
    },
    "answer": "A",
    "explanation": "The provision for 'Supply Sector' is specifically outlined in Section 16 of Republic Act No. 9136.",
    "id": 127
  },
  {
    "difficulty": "medium",
    "category": "Section Reference",
    "question": "Which specific section of the Electric Power Industry Reform Act of 2001 (EPIRA) details the provisions for 'Wholesale Electricity Spot Market (WESM)'?",
    "options": {
      "A": "Section 17",
      "B": "Section 20",
      "C": "Section 24",
      "D": "Section 22"
    },
    "answer": "A",
    "explanation": "The provision for 'Wholesale Electricity Spot Market (WESM)' is specifically outlined in Section 17 of Republic Act No. 9136.",
    "id": 128
  },
  {
    "difficulty": "medium",
    "category": "Section Reference",
    "question": "Which specific section of the Electric Power Industry Reform Act of 2001 (EPIRA) details the provisions for 'Retail Competition and Open Access'?",
    "options": {
      "A": "Section 27",
      "B": "Section 23",
      "C": "Section 25",
      "D": "Section 20"
    },
    "answer": "D",
    "explanation": "The provision for 'Retail Competition and Open Access' is specifically outlined in Section 20 of Republic Act No. 9136.",
    "id": 129
  },
  {
    "difficulty": "medium",
    "category": "Section Reference",
    "question": "Which specific section of the Electric Power Industry Reform Act of 2001 (EPIRA) details the provisions for 'Universal Charge'?",
    "options": {
      "A": "Section 39",
      "B": "Section 34",
      "C": "Section 41",
      "D": "Section 37"
    },
    "answer": "B",
    "explanation": "The provision for 'Universal Charge' is specifically outlined in Section 34 of Republic Act No. 9136.",
    "id": 130
  },
  {
    "difficulty": "medium",
    "category": "Section Reference",
    "question": "Which specific section of the Electric Power Industry Reform Act of 2001 (EPIRA) details the provisions for 'Powers and Functions of the DOE'?",
    "options": {
      "A": "Section 37",
      "B": "Section 42",
      "C": "Section 40",
      "D": "Section 44"
    },
    "answer": "A",
    "explanation": "The provision for 'Powers and Functions of the DOE' is specifically outlined in Section 37 of Republic Act No. 9136.",
    "id": 131
  },
  {
    "difficulty": "medium",
    "category": "Section Reference",
    "question": "Which specific section of the Electric Power Industry Reform Act of 2001 (EPIRA) details the provisions for 'Creation of the ERC'?",
    "options": {
      "A": "Section 38",
      "B": "Section 43",
      "C": "Section 45",
      "D": "Section 41"
    },
    "answer": "A",
    "explanation": "The provision for 'Creation of the ERC' is specifically outlined in Section 38 of Republic Act No. 9136.",
    "id": 132
  },
  {
    "difficulty": "medium",
    "category": "Section Reference",
    "question": "Which specific section of the Electric Power Industry Reform Act of 2001 (EPIRA) details the provisions for 'Creation of PSALM Corporation'?",
    "options": {
      "A": "Section 56",
      "B": "Section 49",
      "C": "Section 52",
      "D": "Section 54"
    },
    "answer": "B",
    "explanation": "The provision for 'Creation of PSALM Corporation' is specifically outlined in Section 49 of Republic Act No. 9136.",
    "id": 133
  },
  {
    "difficulty": "medium",
    "category": "Section Reference",
    "question": "Which specific section of the Electric Power Industry Reform Act of 2001 (EPIRA) details the provisions for 'Joint Congressional Power Commission (JCPC)'?",
    "options": {
      "A": "Section 69",
      "B": "Section 67",
      "C": "Section 62",
      "D": "Section 65"
    },
    "answer": "C",
    "explanation": "The provision for 'Joint Congressional Power Commission (JCPC)' is specifically outlined in Section 62 of Republic Act No. 9136.",
    "id": 134
  },
  {
    "difficulty": "medium",
    "category": "IRR Rules",
    "question": "Which Rule of the EPIRA Implementing Rules and Regulations (IRR) specifically details the regulations for 'General Provisions'?",
    "options": {
      "A": "Rule 6",
      "B": "Rule 4",
      "C": "Rule 1",
      "D": "Rule 3"
    },
    "answer": "C",
    "explanation": "The EPIRA IRR has 21 rules, and Rule 1 governs 'General Provisions'.",
    "id": 135
  },
  {
    "difficulty": "medium",
    "category": "IRR Rules",
    "question": "Which Rule of the EPIRA Implementing Rules and Regulations (IRR) specifically details the regulations for 'Scope of Application'?",
    "options": {
      "A": "Rule 7",
      "B": "Rule 5",
      "C": "Rule 4",
      "D": "Rule 2"
    },
    "answer": "D",
    "explanation": "The EPIRA IRR has 21 rules, and Rule 2 governs 'Scope of Application'.",
    "id": 136
  },
  {
    "difficulty": "medium",
    "category": "IRR Rules",
    "question": "Which Rule of the EPIRA Implementing Rules and Regulations (IRR) specifically details the regulations for 'Definition of Terms'?",
    "options": {
      "A": "Rule 3",
      "B": "Rule 8",
      "C": "Rule 5",
      "D": "Rule 6"
    },
    "answer": "A",
    "explanation": "The EPIRA IRR has 21 rules, and Rule 3 governs 'Definition of Terms'.",
    "id": 137
  },
  {
    "difficulty": "medium",
    "category": "IRR Rules",
    "question": "Which Rule of the EPIRA Implementing Rules and Regulations (IRR) specifically details the regulations for 'Industry Structure and Restructuring'?",
    "options": {
      "A": "Rule 4",
      "B": "Rule 7",
      "C": "Rule 6",
      "D": "Rule 9"
    },
    "answer": "A",
    "explanation": "The EPIRA IRR has 21 rules, and Rule 4 governs 'Industry Structure and Restructuring'.",
    "id": 138
  },
  {
    "difficulty": "medium",
    "category": "IRR Rules",
    "question": "Which Rule of the EPIRA Implementing Rules and Regulations (IRR) specifically details the regulations for 'Generation Sector'?",
    "options": {
      "A": "Rule 10",
      "B": "Rule 5",
      "C": "Rule 7",
      "D": "Rule 8"
    },
    "answer": "B",
    "explanation": "The EPIRA IRR has 21 rules, and Rule 5 governs 'Generation Sector'.",
    "id": 139
  },
  {
    "difficulty": "medium",
    "category": "IRR Rules",
    "question": "Which Rule of the EPIRA Implementing Rules and Regulations (IRR) specifically details the regulations for 'Transmission Sector'?",
    "options": {
      "A": "Rule 11",
      "B": "Rule 9",
      "C": "Rule 6",
      "D": "Rule 8"
    },
    "answer": "C",
    "explanation": "The EPIRA IRR has 21 rules, and Rule 6 governs 'Transmission Sector'.",
    "id": 140
  },
  {
    "difficulty": "medium",
    "category": "IRR Rules",
    "question": "Which Rule of the EPIRA Implementing Rules and Regulations (IRR) specifically details the regulations for 'Distribution Sector'?",
    "options": {
      "A": "Rule 9",
      "B": "Rule 10",
      "C": "Rule 7",
      "D": "Rule 12"
    },
    "answer": "C",
    "explanation": "The EPIRA IRR has 21 rules, and Rule 7 governs 'Distribution Sector'.",
    "id": 141
  },
  {
    "difficulty": "medium",
    "category": "IRR Rules",
    "question": "Which Rule of the EPIRA Implementing Rules and Regulations (IRR) specifically details the regulations for 'Supply Sector'?",
    "options": {
      "A": "Rule 8",
      "B": "Rule 11",
      "C": "Rule 13",
      "D": "Rule 10"
    },
    "answer": "A",
    "explanation": "The EPIRA IRR has 21 rules, and Rule 8 governs 'Supply Sector'.",
    "id": 142
  },
  {
    "difficulty": "medium",
    "category": "IRR Rules",
    "question": "Which Rule of the EPIRA Implementing Rules and Regulations (IRR) specifically details the regulations for 'Wholesale Electricity Spot Market (WESM)'?",
    "options": {
      "A": "Rule 11",
      "B": "Rule 9",
      "C": "Rule 14",
      "D": "Rule 12"
    },
    "answer": "B",
    "explanation": "The EPIRA IRR has 21 rules, and Rule 9 governs 'Wholesale Electricity Spot Market (WESM)'.",
    "id": 143
  },
  {
    "difficulty": "medium",
    "category": "IRR Rules",
    "question": "Which Rule of the EPIRA Implementing Rules and Regulations (IRR) specifically details the regulations for 'Retail Competition and Open Access'?",
    "options": {
      "A": "Rule 12",
      "B": "Rule 10",
      "C": "Rule 15",
      "D": "Rule 13"
    },
    "answer": "B",
    "explanation": "The EPIRA IRR has 21 rules, and Rule 10 governs 'Retail Competition and Open Access'.",
    "id": 144
  },
  {
    "difficulty": "medium",
    "category": "IRR Rules",
    "question": "Which Rule of the EPIRA Implementing Rules and Regulations (IRR) specifically details the regulations for 'Market Power Abuse and Anti-Competitive Behavior'?",
    "options": {
      "A": "Rule 13",
      "B": "Rule 16",
      "C": "Rule 11",
      "D": "Rule 14"
    },
    "answer": "C",
    "explanation": "The EPIRA IRR has 21 rules, and Rule 11 governs 'Market Power Abuse and Anti-Competitive Behavior'.",
    "id": 145
  },
  {
    "difficulty": "medium",
    "category": "IRR Rules",
    "question": "Which Rule of the EPIRA Implementing Rules and Regulations (IRR) specifically details the regulations for 'Bilateral Power Supply Contracts'?",
    "options": {
      "A": "Rule 17",
      "B": "Rule 15",
      "C": "Rule 12",
      "D": "Rule 14"
    },
    "answer": "C",
    "explanation": "The EPIRA IRR has 21 rules, and Rule 12 governs 'Bilateral Power Supply Contracts'.",
    "id": 146
  },
  {
    "difficulty": "medium",
    "category": "IRR Rules",
    "question": "Which Rule of the EPIRA Implementing Rules and Regulations (IRR) specifically details the regulations for 'Universal Charge'?",
    "options": {
      "A": "Rule 15",
      "B": "Rule 18",
      "C": "Rule 16",
      "D": "Rule 13"
    },
    "answer": "D",
    "explanation": "The EPIRA IRR has 21 rules, and Rule 13 governs 'Universal Charge'.",
    "id": 147
  },
  {
    "difficulty": "medium",
    "category": "IRR Rules",
    "question": "Which Rule of the EPIRA Implementing Rules and Regulations (IRR) specifically details the regulations for 'Missionary Electrification'?",
    "options": {
      "A": "Rule 17",
      "B": "Rule 16",
      "C": "Rule 14",
      "D": "Rule 19"
    },
    "answer": "C",
    "explanation": "The EPIRA IRR has 21 rules, and Rule 14 governs 'Missionary Electrification'.",
    "id": 148
  },
  {
    "difficulty": "medium",
    "category": "IRR Rules",
    "question": "Which Rule of the EPIRA Implementing Rules and Regulations (IRR) specifically details the regulations for 'National Electrification Administration (NEA) and Electric Cooperatives'?",
    "options": {
      "A": "Rule 20",
      "B": "Rule 15",
      "C": "Rule 18",
      "D": "Rule 17"
    },
    "answer": "B",
    "explanation": "The EPIRA IRR has 21 rules, and Rule 15 governs 'National Electrification Administration (NEA) and Electric Cooperatives'.",
    "id": 149
  },
  {
    "difficulty": "medium",
    "category": "IRR Rules",
    "question": "Which Rule of the EPIRA Implementing Rules and Regulations (IRR) specifically details the regulations for 'Privatization of NPC Assets'?",
    "options": {
      "A": "Rule 18",
      "B": "Rule 16",
      "C": "Rule 21",
      "D": "Rule 19"
    },
    "answer": "B",
    "explanation": "The EPIRA IRR has 21 rules, and Rule 16 governs 'Privatization of NPC Assets'.",
    "id": 150
  },
  {
    "difficulty": "medium",
    "category": "IRR Rules",
    "question": "Which Rule of the EPIRA Implementing Rules and Regulations (IRR) specifically details the regulations for 'Privatization of TRANSCO'?",
    "options": {
      "A": "Rule 17",
      "B": "Rule 19",
      "C": "Rule 20",
      "D": "Rule 22"
    },
    "answer": "A",
    "explanation": "The EPIRA IRR has 21 rules, and Rule 17 governs 'Privatization of TRANSCO'.",
    "id": 151
  },
  {
    "difficulty": "medium",
    "category": "IRR Rules",
    "question": "Which Rule of the EPIRA Implementing Rules and Regulations (IRR) specifically details the regulations for 'Administration of IPP Contracts'?",
    "options": {
      "A": "Rule 18",
      "B": "Rule 23",
      "C": "Rule 21",
      "D": "Rule 20"
    },
    "answer": "A",
    "explanation": "The EPIRA IRR has 21 rules, and Rule 18 governs 'Administration of IPP Contracts'.",
    "id": 152
  },
  {
    "difficulty": "medium",
    "category": "IRR Rules",
    "question": "Which Rule of the EPIRA Implementing Rules and Regulations (IRR) specifically details the regulations for 'Energy Regulatory Commission (ERC)'?",
    "options": {
      "A": "Rule 22",
      "B": "Rule 19",
      "C": "Rule 24",
      "D": "Rule 21"
    },
    "answer": "B",
    "explanation": "The EPIRA IRR has 21 rules, and Rule 19 governs 'Energy Regulatory Commission (ERC)'.",
    "id": 153
  },
  {
    "difficulty": "medium",
    "category": "IRR Rules",
    "question": "Which Rule of the EPIRA Implementing Rules and Regulations (IRR) specifically details the regulations for 'Joint Congressional Power Commission (JCPC)'?",
    "options": {
      "A": "Rule 20",
      "B": "Rule 25",
      "C": "Rule 22",
      "D": "Rule 23"
    },
    "answer": "A",
    "explanation": "The EPIRA IRR has 21 rules, and Rule 20 governs 'Joint Congressional Power Commission (JCPC)'.",
    "id": 154
  },
  {
    "difficulty": "medium",
    "category": "IRR Rules",
    "question": "Which Rule of the EPIRA Implementing Rules and Regulations (IRR) specifically details the regulations for 'Fines, Penalties and Transition Provisions'?",
    "options": {
      "A": "Rule 26",
      "B": "Rule 21",
      "C": "Rule 24",
      "D": "Rule 23"
    },
    "answer": "B",
    "explanation": "The EPIRA IRR has 21 rules, and Rule 21 governs 'Fines, Penalties and Transition Provisions'.",
    "id": 155
  },
  {
    "difficulty": "medium",
    "category": "Regulatory Functions",
    "question": "What is the legal implication of generation not being considered a public utility under Section 6?",
    "options": {
      "A": "Generators are exempt from paying corporate income taxes",
      "B": "Generators are free from any environmental regulations",
      "C": "Generators can sell power to captive markets without regulation",
      "D": "Generators do not require a national legislative franchise, only an ERC Certificate of Compliance"
    },
    "answer": "D",
    "explanation": "Since generation is not a public utility, it does not require a congressional franchise (Sec 6).",
    "id": 156
  },
  {
    "difficulty": "medium",
    "category": "Regulatory Functions",
    "question": "Who acts as the System Operator of the high-voltage transmission grid under Section 9?",
    "options": {
      "A": "The Energy Regulatory Commission",
      "B": "The Wholesale Electricity Spot Market Board",
      "C": "The Department of Energy directly",
      "D": "The entity responsible for central dispatch and grid reliability, acting under TRANSCO or its concessionaire"
    },
    "answer": "D",
    "explanation": "The System Operator (under TRANSCO or its concessionaire) handles central dispatch and grid security (Sec 9).",
    "id": 157
  },
  {
    "difficulty": "medium",
    "category": "Regulatory Functions",
    "question": "Under Section 10, how should TRANSCO dispose of its subtransmission assets?",
    "options": {
      "A": "Retain them permanently under government ownership",
      "B": "Auction them to foreign transmission companies",
      "C": "Sell them to generation companies to connect power plants",
      "D": "Transfer them to qualified distribution utilities that operate in the same area"
    },
    "answer": "D",
    "explanation": "Section 10 mandates that subtransmission assets must be disposed of to qualified DUs.",
    "id": 158
  },
  {
    "difficulty": "medium",
    "category": "Regulatory Functions",
    "question": "Under Section 13, who determines and regulates the distribution wheeling charges?",
    "options": {
      "A": "The distribution utilities themselves",
      "B": "National Electrification Administration (NEA)",
      "C": "Energy Regulatory Commission (ERC)",
      "D": "Department of Energy (DOE)"
    },
    "answer": "C",
    "explanation": "Section 13 states that the distribution wheeling charges are regulated and approved by the ERC.",
    "id": 159
  },
  {
    "difficulty": "medium",
    "category": "Regulatory Functions",
    "question": "Under Section 15, does a distribution utility have the exclusive right to distribute electricity in its franchise area?",
    "options": {
      "A": "Yes, but only for the transmission of high voltage energy",
      "B": "No, franchises are automatically dissolved under open access",
      "C": "No, open access allows any supplier to lay down new distribution wires",
      "D": "Yes, distribution utilities retain their exclusive franchise rights in their areas"
    },
    "answer": "D",
    "explanation": "Section 15 states that the DU's franchise area remains exclusive for the distribution of electricity.",
    "id": 160
  },
  {
    "difficulty": "medium",
    "category": "Regulatory Functions",
    "question": "Under Section 16, who must obtain a license from the ERC to supply electricity to the contestable market?",
    "options": {
      "A": "Any supplier, broker, or aggregator",
      "B": "Only the National Power Corporation",
      "C": "Only private distribution utilities",
      "D": "Only foreign power generation groups"
    },
    "answer": "A",
    "explanation": "Section 16 requires all suppliers, brokers, and aggregators to obtain a license from the ERC.",
    "id": 161
  },
  {
    "difficulty": "medium",
    "category": "Regulatory Functions",
    "question": "What happens to WESM rules in case of conflicts with existing power supply agreements under Section 30?",
    "options": {
      "A": "WESM rules must not violate rights under contracts approved before the Act",
      "B": "All existing contracts are declared null and void",
      "C": "The ERC will arbitrate and dissolve all prior contracts",
      "D": "WESM rules automatically supersede all existing contracts"
    },
    "answer": "A",
    "explanation": "Section 30 protects the contractual rights of parties under agreements approved before the Act.",
    "id": 162
  },
  {
    "difficulty": "medium",
    "category": "Regulatory Functions",
    "question": "Under Section 34, what is the 'Universal Charge' collected from all end-users used for?",
    "options": {
      "A": "Missionary electrification, stranded debts, and environmental rehabilitation",
      "B": "Building new coal power plants in metropolitan areas",
      "C": "Refunding taxes to distribution utilities",
      "D": "The salaries of ERC commissioners and DOE staff"
    },
    "answer": "A",
    "explanation": "Section 34 lists the components of the Universal Charge: missionary electrification, stranded costs, environmental funds, etc.",
    "id": 163
  },
  {
    "difficulty": "medium",
    "category": "Regulatory Functions",
    "question": "Under Section 37, how is the DOE's policy-making role defined during industry restructuring?",
    "options": {
      "A": "Overall supervisor of the restructuring process, formulating policies and preparing energy plans",
      "B": "Quasi-judicial regulator setting all electricity tariffs",
      "C": "Sole operator of the transmission backbone grid",
      "D": "Manager of the sales and privatization of NPC's assets"
    },
    "answer": "A",
    "explanation": "Section 37 expands the DOE's role as the policy supervisor and formulator of energy programs.",
    "id": 164
  },
  {
    "difficulty": "medium",
    "category": "Regulatory Functions",
    "question": "What are the powers of the ERC under Section 43 regarding dispute resolution?",
    "options": {
      "A": "Fix fuel import prices for power generation companies",
      "B": "Adjudicate disputes between electric power industry participants, with decisions appealable to courts",
      "C": "Imprison individuals violating grid codes directly",
      "D": "Dissolve distribution utilities without congressional review"
    },
    "answer": "B",
    "explanation": "Section 43 grants the ERC quasi-judicial powers to resolve disputes in the power sector.",
    "id": 165
  },
  {
    "difficulty": "medium",
    "category": "Regulatory Functions",
    "question": "What is the primary role of the IPP Administrators appointed by PSALM under Section 51?",
    "options": {
      "A": "To manage and sell the contracted energy output of NPC's contracts with IPPs",
      "B": "To audit the transmission assets of TRANSCO",
      "C": "To license retail electricity suppliers",
      "D": "To construct new independent power plants"
    },
    "answer": "A",
    "explanation": "IPP Administrators manage the contracted energy output of NPC's IPP contracts (Sec 51).",
    "id": 166
  },
  {
    "difficulty": "medium",
    "category": "Regulatory Functions",
    "question": "Under Section 58, what is the missionary electrification mandate of the NPC-SPUG?",
    "options": {
      "A": "To manage the WESM spot market",
      "B": "To audit system losses in urban distribution utilities",
      "C": "To fund the debt restructuring of electric cooperatives",
      "D": "To provide power generation and delivery systems in areas not connected to the transmission grid"
    },
    "answer": "D",
    "explanation": "SPUG handles missionary electrification in off-grid or remote areas (Sec 58).",
    "id": 167
  },
  {
    "difficulty": "medium",
    "category": "Regulatory Functions",
    "question": "Under Section 61, what is the primary condition for the condonation of electric cooperatives' debts by PSALM?",
    "options": {
      "A": "Cooperatives must immediately privatize and sell to private firms",
      "B": "Cooperatives must cease operations and transfer assets to LGUs",
      "C": "Condonation is granted to help them achieve financial viability and reduce rates",
      "D": "Cooperatives must pay 50% of the debts upfront"
    },
    "answer": "C",
    "explanation": "Section 61 provides debt condonation to help electric cooperatives become financially viable and lower electricity costs.",
    "id": 168
  },
  {
    "difficulty": "medium",
    "category": "Regulatory Functions",
    "question": "Under Section 62, which of the following is true regarding JCPC membership?",
    "options": {
      "A": "It is composed of 7 senators and 7 representatives, chaired by the respective heads of Energy committees",
      "B": "It is composed of 5 senators, 5 representatives, and 3 Cabinet secretaries",
      "C": "It is chaired by the Chairman of the ERC",
      "D": "It is composed of representatives from private generation companies"
    },
    "answer": "A",
    "explanation": "Section 62 outlines the JCPC composition: 14 members from Congress, co-chaired by Senate and House energy chairs.",
    "id": 169
  },
  {
    "difficulty": "medium",
    "category": "Regulatory Functions",
    "question": "Under Section 65, what is the environmental charge component of the Universal Charge used for?",
    "options": {
      "A": "Paying the carbon tax of coal-fired power plants",
      "B": "Funding the department of environment's administrative budget",
      "C": "Subsiding solar panel installations in residential homes",
      "D": "Rehabilitation of watersheds and environmental projects of NPC-generating assets"
    },
    "answer": "D",
    "explanation": "Section 65 states the environmental fund is for watershed rehabilitation and projects related to NPC plants.",
    "id": 170
  },
  {
    "difficulty": "medium",
    "category": "Regulatory Functions",
    "question": "What is the status of bilateral power supply contracts under Section 22?",
    "options": {
      "A": "Bilateral contracts are not subject to any regulatory review",
      "B": "Only NPC is allowed to enter into bilateral contracts",
      "C": "DUs may enter into bilateral supply contracts subject to review and approval by the ERC",
      "D": "Bilateral contracts are banned, and all purchases must go through WESM"
    },
    "answer": "C",
    "explanation": "Section 22 permits bilateral power supply contracts subject to ERC review and approval.",
    "id": 171
  },
  {
    "difficulty": "medium",
    "category": "Regulatory Functions",
    "question": "What is the Distribution Code designed to ensure under Section 26?",
    "options": {
      "A": "The bidding and settlement rules of WESM",
      "B": "The privatization of electric cooperatives",
      "C": "The transition of captive markets into contestable markets",
      "D": "The safe, reliable, and efficient operation of the distribution systems"
    },
    "answer": "D",
    "explanation": "Section 26 mandates a Distribution Code to ensure safe, reliable, and efficient distribution system operations.",
    "id": 172
  },
  {
    "difficulty": "medium",
    "category": "Regulatory Functions",
    "question": "Under Section 27, who performs the System Operator functions for central dispatch?",
    "options": {
      "A": "The Department of Energy directly",
      "B": "TRANSCO or its concessionaire, as authorized by the ERC",
      "C": "The Wholesale Electricity Spot Market Operator",
      "D": "The private generation companies collectively"
    },
    "answer": "B",
    "explanation": "Section 27 states that TRANSCO or its concessionaire acts as the System Operator under ERC rules.",
    "id": 173
  },
  {
    "difficulty": "medium",
    "category": "Regulatory Functions",
    "question": "What is the nature of the Lifeline Rate subsidy under Section 73?",
    "options": {
      "A": "It is paid out of the universal charge special trust fund",
      "B": "It is cross-subsidized by other non-lifeline end-users in the same distribution system",
      "C": "It is paid by generation companies as a tax write-off",
      "D": "It is funded directly by the national government's annual budget"
    },
    "answer": "B",
    "explanation": "Section 73 specifies that the lifeline rate is cross-subsidized by other consumers within the DU system.",
    "id": 174
  },
  {
    "difficulty": "medium",
    "category": "Regulatory Functions",
    "question": "What happens to TRANSCO's ownership of transmission assets under a concession contract (Section 21)?",
    "options": {
      "A": "Ownership is transferred to the power generation companies",
      "B": "The concessionaire gains full ownership of all transmission assets",
      "C": "TRANSCO retains ownership of the transmission assets, while the concessionaire operates and maintains them",
      "D": "Assets are leased to local government units"
    },
    "answer": "C",
    "explanation": "Section 21 maintains TRANSCO's ownership of the transmission assets, awarding only operations to the concessionaire.",
    "id": 175
  },
  {
    "difficulty": "medium",
    "category": "Regulatory Functions",
    "question": "Under the EPIRA IRR, which sector does a Retail Electricity Supplier (RES) belong to?",
    "options": {
      "A": "Supply Sector",
      "B": "Generation Sector",
      "C": "Transmission Sector",
      "D": "Distribution Sector"
    },
    "answer": "A",
    "explanation": "RES belongs to the Supply Sector under IRR Rule 8.",
    "id": 176
  },
  {
    "difficulty": "medium",
    "category": "Regulatory Functions",
    "question": "What is a 'contestable customer' under the open access rules?",
    "options": {
      "A": "A customer that operates its own generation plants",
      "B": "An electricity end-user that has a choice of supplier of electricity",
      "C": "A customer that is exempt from the Universal Charge",
      "D": "A customer that does not pay distribution wheeling charges"
    },
    "answer": "B",
    "explanation": "A contestable customer has a choice of electricity supplier (IRR Rule 10).",
    "id": 177
  },
  {
    "difficulty": "medium",
    "category": "Regulatory Functions",
    "question": "What is a 'captive customer' under the EPIRA framework?",
    "options": {
      "A": "A customer whose power bills are fully paid by local government units",
      "B": "An end-user who generates their own electricity using solar panels",
      "C": "An industrial customer buying directly from WESM",
      "D": "An end-user who can only purchase electricity from the distribution utility in their area"
    },
    "answer": "D",
    "explanation": "A captive customer has no choice of supplier and must buy from the local franchised DU (Sec 4).",
    "id": 178
  },
  {
    "difficulty": "medium",
    "category": "Regulatory Functions",
    "question": "What is the primary function of the WESM Market Operator?",
    "options": {
      "A": "To operate the spot market, perform billing and settlement, and manage market operations",
      "B": "To condone the debts of electric cooperatives",
      "C": "To regulate the rates of captive markets",
      "D": "To build transmission lines connecting isolated islands"
    },
    "answer": "A",
    "explanation": "The Market Operator coordinates and operates the WESM spot market, billing, and settlements (Sec 30).",
    "id": 179
  },
  {
    "difficulty": "medium",
    "category": "Regulatory Functions",
    "question": "Who chairs the Joint Congressional Power Commission (JCPC)?",
    "options": {
      "A": "The Chairman of the Energy Regulatory Commission",
      "B": "The Secretary of the Department of Energy",
      "C": "The President of the Philippines",
      "D": "Co-chaired by the Chairpersons of the Senate and House Committees on Energy"
    },
    "answer": "D",
    "explanation": "The JCPC is co-chaired by the Senate and House Energy committee chairs (Sec 62).",
    "id": 180
  },
  {
    "difficulty": "medium",
    "category": "Regulatory Functions",
    "question": "Under EPIRA, what is the role of the System Operator (SO)?",
    "options": {
      "A": "Responsible for generation dispatch and maintaining the security and reliability of the transmission grid",
      "B": "To manage the privatization of NPC's assets",
      "C": "To license retail electricity suppliers",
      "D": "To set the retail rates for all residential consumers"
    },
    "answer": "A",
    "explanation": "The SO manages grid reliability and coordinates dispatch instructions (Sec 9/27).",
    "id": 181
  },
  {
    "difficulty": "medium",
    "category": "Regulatory Functions",
    "question": "What are the components of the Universal Charge under Section 34?",
    "options": {
      "A": "Salaries of ERC commissioners and DOE administrative budgets",
      "B": "Subsidies for importing coal and diesel fuels",
      "C": "Corporate taxes of generation companies and distribution wheeling fees",
      "D": "Missionary electrification, environmental charge, stranded debts/costs of NPC, and stranded costs of DUs"
    },
    "answer": "D",
    "explanation": "Section 34 specifies the UC components for missionary, environmental, and stranded costs/debts.",
    "id": 182
  },
  {
    "difficulty": "medium",
    "category": "Regulatory Functions",
    "question": "What does 'unbundling of rates' mean under EPIRA?",
    "options": {
      "A": "Separating the charges for generation, transmission, distribution, supply, and other services on the bill",
      "B": "Exempting residential customers from paying system losses",
      "C": "Combining all charges into a single flat rate for consumers",
      "D": "Allowing generators to charge consumers directly without DUs"
    },
    "answer": "A",
    "explanation": "Unbundling separates the utility bill components so consumers see what they pay for each service (Sec 36).",
    "id": 183
  },
  {
    "difficulty": "medium",
    "category": "Regulatory Functions",
    "question": "What is the role of the Department of Energy in relation to WESM?",
    "options": {
      "A": "To supervise the market and approve WESM rules recommended by the market operator",
      "B": "To audit the accounting books of all generators",
      "C": "To set the hourly spot market clearing prices",
      "D": "To act as the sole buyer and seller of electricity in the market"
    },
    "answer": "A",
    "explanation": "The DOE supervises WESM and approves the market rules (Sec 37/30).",
    "id": 184
  },
  {
    "difficulty": "medium",
    "category": "Regulatory Functions",
    "question": "How are WESM rules amended?",
    "options": {
      "A": "Voted on by all residential electricity end-users",
      "B": "Proposed by market participants/board, and approved by the ERC",
      "C": "Declared directly by the JCPC co-chairmen",
      "D": "Drafted and approved solely by the DOE Secretary"
    },
    "answer": "B",
    "explanation": "WESM rules are amended through market processes and approved by the ERC (Sec 30).",
    "id": 185
  },
  {
    "difficulty": "medium",
    "category": "Regulatory Functions",
    "question": "What is the missionary electrification charge of the Universal Charge used for?",
    "options": {
      "A": "To fund the administrative operations of the DOE",
      "B": "To fund power generation and distribution projects in off-grid and remote areas",
      "C": "To build transmission lines connecting Luzon and Visayas",
      "D": "To pay the system losses of urban distribution utilities"
    },
    "answer": "B",
    "explanation": "The missionary electrification component funds off-grid and remote island power projects (Sec 34/58).",
    "id": 186
  },
  {
    "difficulty": "medium",
    "category": "Regulatory Functions",
    "question": "What is the environmental charge of the Universal Charge used for?",
    "options": {
      "A": "Funding the Department of Environment's administrative budget",
      "B": "Subsidizing residential solar panel installations",
      "C": "Paying carbon taxes of private coal-fired power plants",
      "D": "Rehabilitation of watersheds and environmental preservation near NPC power plants"
    },
    "answer": "D",
    "explanation": "Section 65 specifies that the environmental charge funds watershed rehabilitation and project management near NPC plants.",
    "id": 187
  },
  {
    "difficulty": "medium",
    "category": "Regulatory Functions",
    "question": "What is the main objective of performance-based regulation (PBR) for DUs?",
    "options": {
      "A": "To incentivize distribution utilities to improve efficiency and service quality through rate caps",
      "B": "To nationalize distribution utilities that fail to meet targets",
      "C": "To guarantee a flat 12% return on rate base for all utilities",
      "D": "To eliminate all system losses regardless of cost"
    },
    "answer": "A",
    "explanation": "PBR incentivizes DUs to improve efficiency and service by capping rates based on performance metrics (Sec 43).",
    "id": 188
  },
  {
    "difficulty": "medium",
    "category": "Regulatory Functions",
    "question": "Who is responsible for ensuring the reliability and safety of local distribution systems?",
    "options": {
      "A": "The National Transmission Corporation",
      "B": "The franchised distribution utility in that area",
      "C": "The Wholesale Electricity Spot Market Board",
      "D": "The Department of Energy's engineering bureau"
    },
    "answer": "B",
    "explanation": "The franchised DU is responsible for operating and maintaining its distribution system safely (Sec 12).",
    "id": 189
  },
  {
    "difficulty": "medium",
    "category": "Regulatory Functions",
    "question": "Under what condition can a generation company hold shares in TRANSCO?",
    "options": {
      "A": "Only if it is a renewable energy generation company",
      "B": "Up to a maximum of 15% of TRANSCO's common shares",
      "C": "It cannot; cross-ownership is strictly prohibited under Section 45",
      "D": "Subject to the approval of the Department of Finance"
    },
    "answer": "C",
    "explanation": "Section 45 strictly prohibits cross-ownership between generators/DUs and TRANSCO or its concessionaire.",
    "id": 190
  },
  {
    "difficulty": "medium",
    "category": "Regulatory Functions",
    "question": "Can a distribution utility own generation plants?",
    "options": {
      "A": "No, DUs are strictly banned from owning any generation capacity",
      "B": "Yes, with no limits on capacity or sourcing",
      "C": "Yes, subject to ERC market share caps and associate sourcing limits",
      "D": "Yes, but only in off-grid missionary areas"
    },
    "answer": "C",
    "explanation": "DUs can own generation capacity subject to Section 45 market caps and bilateral contract limits.",
    "id": 191
  },
  {
    "difficulty": "medium",
    "category": "Regulatory Functions",
    "question": "Can a retail electricity supplier (RES) also be a generation company?",
    "options": {
      "A": "No, a RES must be a separate entity with no links to generators",
      "B": "Yes, subject to licensing and market power abuse restrictions",
      "C": "Yes, but only if it is owned by the government",
      "D": "No, because a RES must be owned by a distribution utility"
    },
    "answer": "B",
    "explanation": "A generation company or its affiliate can operate as a licensed RES (Sec 16/45).",
    "id": 192
  },
  {
    "difficulty": "medium",
    "category": "Regulatory Functions",
    "question": "What is a 'captive market' customer's rate structure?",
    "options": {
      "A": "A flat rate with no separation of services",
      "B": "Fully regulated by the ERC, consisting of unbundled charges",
      "C": "Market-driven, determined by hourly WESM clearing prices",
      "D": "Fixed by local municipal councils based on local taxes"
    },
    "answer": "B",
    "explanation": "Captive market rates are unbundled and regulated/approved by the ERC (Sec 14).",
    "id": 193
  },
  {
    "difficulty": "medium",
    "category": "Regulatory Functions",
    "question": "Under the Grid Code, what is a 'System Operator'?",
    "options": {
      "A": "The technician responsible for customer meter readings",
      "B": "The general manager of a local electric cooperative",
      "C": "The software package used to settle spot market trades",
      "D": "The entity responsible for central dispatch and coordinating the high voltage backbone"
    },
    "answer": "D",
    "explanation": "The SO manages grid reliability and coordinates central dispatch (Sec 9/27).",
    "id": 194
  },
  {
    "difficulty": "medium",
    "category": "Regulatory Functions",
    "question": "Under the Distribution Code, what is the standard voltage level for distribution?",
    "options": {
      "A": "Typically below 115 kV down to low voltage levels",
      "B": "Direct current (DC) voltage levels only",
      "C": "Any voltage level including generation outputs",
      "D": "High voltage levels above 230 kV"
    },
    "answer": "A",
    "explanation": "Distribution systems operate at voltages below the high-voltage transmission levels (Sec 4).",
    "id": 195
  },
  {
    "difficulty": "medium",
    "category": "Regulatory Functions",
    "question": "What is the role of the National Electrification Administration (NEA) in cooperative debt relief?",
    "options": {
      "A": "NEA coordinates with PSALM to transfer the cooperative debts for condonation",
      "B": "NEA pays the debts using its own annual budget",
      "C": "NEA forces the cooperatives to sell all assets to private firms",
      "D": "NEA cancels the debts and levies a new tax on cooperative members"
    },
    "answer": "A",
    "explanation": "Section 61 condones cooperative debts through transfer and assumption by PSALM.",
    "id": 196
  },
  {
    "difficulty": "medium",
    "category": "Regulatory Functions",
    "question": "What is the target of the missionary electrification plan?",
    "options": {
      "A": "To eliminate all private utility operations in provincial areas",
      "B": "To connect all remote islands to the Luzon grid via submarine cables",
      "C": "To achieve 100% electrification in off-grid and remote areas",
      "D": "To generate power solely using nuclear energy in remote zones"
    },
    "answer": "C",
    "explanation": "Missionary electrification aims to bring power to all off-grid, unviable, and remote areas (Sec 58).",
    "id": 197
  },
  {
    "difficulty": "medium",
    "category": "Regulatory Functions",
    "question": "Who is responsible for the dispatch of generation plants in WESM?",
    "options": {
      "A": "The System Operator based on merit order instructions from WESM",
      "B": "The local government units based on local load requirements",
      "C": "The Department of Energy Secretary directly",
      "D": "The generator owners themselves based on contract demand"
    },
    "answer": "A",
    "explanation": "The SO handles physical dispatch based on WESM market clearing instructions (Sec 9/30).",
    "id": 198
  },
  {
    "difficulty": "medium",
    "category": "Regulatory Functions",
    "question": "What is the 'merit order' dispatch in WESM?",
    "options": {
      "A": "Dispatching plants based on their historical construction dates",
      "B": "Dispatching renewable plants only during peak hours",
      "C": "Dispatching generation plants starting from the lowest-priced bid up to the highest-priced bid needed",
      "D": "Dispatching plants based on the number of employees they have"
    },
    "answer": "C",
    "explanation": "Merit order dispatches resources from the cheapest to the most expensive to meet demand (Sec 30).",
    "id": 199
  },
  {
    "difficulty": "medium",
    "category": "Regulatory Functions",
    "question": "What is a 'bilateral power supply contract' under EPIRA?",
    "options": {
      "A": "A contract between two distribution utilities to share power lines",
      "B": "A direct contract between a generator and a buyer, registered in WESM for dispatch coordination",
      "C": "A contract between WESM and the transmission concessionaire",
      "D": "A contract where the government buys power and resells it to DUs"
    },
    "answer": "B",
    "explanation": "Bilateral contracts are direct commercial supply agreements registered in WESM (Sec 22/30).",
    "id": 200
  },
  {
    "difficulty": "hard",
    "category": "Definitions",
    "question": "Under Section 4 of EPIRA, what term is defined as: \"An amount embedded in the electricity rates of NPC charged to its customers located in a viable regional grid in order to reduce the electricity rates in a less viable regional grid.\"?",
    "options": {
      "A": "Stranded Debts of NPC",
      "B": "Inter-Regional Grid Cross Subsidy",
      "C": "Energy Regulatory Board",
      "D": "Supplier"
    },
    "answer": "B",
    "explanation": "Section 4 of RA 9136 defines the term 'Inter-Regional Grid Cross Subsidy' exactly as: 'An amount embedded in the electricity rates of NPC charged to its customers located in a viable regional grid in order to reduce the electricity rates in a less viable regional grid.'",
    "id": 201
  },
  {
    "difficulty": "hard",
    "category": "Definitions",
    "question": "Under Section 4 of EPIRA, what term is defined as: \"An amount embedded in the electricity rates of NPC charged to distribution utilities and non-utilities with higher load factor and/or delivery voltage in order to reduce the electricity rates in the same regional grid.\"?",
    "options": {
      "A": "Inter-Class Cross Subsidy",
      "B": "Department of Energy",
      "C": "Supplier",
      "D": "Intra-Regional Grid Cross Subsidy"
    },
    "answer": "D",
    "explanation": "Section 4 of RA 9136 defines the term 'Intra-Regional Grid Cross Subsidy' exactly as: 'An amount embedded in the electricity rates of NPC charged to distribution utilities and non-utilities with higher load factor and/or delivery voltage in order to reduce the electricity rates in the same regional grid.'",
    "id": 202
  },
  {
    "difficulty": "hard",
    "category": "Definitions",
    "question": "Under Section 4 of EPIRA, what term is defined as: \"The excess of the contracted cost of electricity under eligible contracts over the actual selling price of the contracted energy output of such contracts in the market.\"?",
    "options": {
      "A": "Supply of Electricity",
      "B": "Stranded contract costs of NPC or DU",
      "C": "Ancillary Services",
      "D": "Distribution Utility"
    },
    "answer": "B",
    "explanation": "Section 4 of RA 9136 defines the term 'Stranded contract costs of NPC or DU' exactly as: 'The excess of the contracted cost of electricity under eligible contracts over the actual selling price of the contracted energy output of such contracts in the market.'",
    "id": 203
  },
  {
    "difficulty": "hard",
    "category": "Definitions",
    "question": "Under Section 4 of EPIRA, what term is defined as: \"Any unpaid financial obligations of NPC which have not been liquidated by the proceeds from the sales and privatization of NPC assets.\"?",
    "options": {
      "A": "Stranded Debts of NPC",
      "B": "Demand Side Management",
      "C": "Franchise Area",
      "D": "Lifeline Rate"
    },
    "answer": "A",
    "explanation": "Section 4 of RA 9136 defines the term 'Stranded Debts of NPC' exactly as: 'Any unpaid financial obligations of NPC which have not been liquidated by the proceeds from the sales and privatization of NPC assets.'",
    "id": 204
  },
  {
    "difficulty": "hard",
    "category": "Section Reference",
    "question": "Which specific section of the Electric Power Industry Reform Act of 2001 (EPIRA) details the provisions for 'Functions and Responsibilities of TRANSCO'?",
    "options": {
      "A": "Section 14",
      "B": "Section 9",
      "C": "Section 12",
      "D": "Section 16"
    },
    "answer": "B",
    "explanation": "The provision for 'Functions and Responsibilities of TRANSCO' is specifically outlined in Section 9 of Republic Act No. 9136.",
    "id": 205
  },
  {
    "difficulty": "hard",
    "category": "Section Reference",
    "question": "Which specific section of the Electric Power Industry Reform Act of 2001 (EPIRA) details the provisions for 'Disposal of Subtransmission Assets'?",
    "options": {
      "A": "Section 15",
      "B": "Section 17",
      "C": "Section 10",
      "D": "Section 13"
    },
    "answer": "C",
    "explanation": "The provision for 'Disposal of Subtransmission Assets' is specifically outlined in Section 10 of Republic Act No. 9136.",
    "id": 206
  },
  {
    "difficulty": "hard",
    "category": "Section Reference",
    "question": "Which specific section of the Electric Power Industry Reform Act of 2001 (EPIRA) details the provisions for 'Distribution Wheeling Charge'?",
    "options": {
      "A": "Section 16",
      "B": "Section 20",
      "C": "Section 18",
      "D": "Section 13"
    },
    "answer": "D",
    "explanation": "The provision for 'Distribution Wheeling Charge' is specifically outlined in Section 13 of Republic Act No. 9136.",
    "id": 207
  },
  {
    "difficulty": "hard",
    "category": "Section Reference",
    "question": "Which specific section of the Electric Power Industry Reform Act of 2001 (EPIRA) details the provisions for 'Retail Rate'?",
    "options": {
      "A": "Section 21",
      "B": "Section 14",
      "C": "Section 17",
      "D": "Section 19"
    },
    "answer": "B",
    "explanation": "The provision for 'Retail Rate' is specifically outlined in Section 14 of Republic Act No. 9136.",
    "id": 208
  },
  {
    "difficulty": "hard",
    "category": "Section Reference",
    "question": "Which specific section of the Electric Power Industry Reform Act of 2001 (EPIRA) details the provisions for 'Profits of TRANSCO'?",
    "options": {
      "A": "Section 23",
      "B": "Section 18",
      "C": "Section 21",
      "D": "Section 25"
    },
    "answer": "B",
    "explanation": "The provision for 'Profits of TRANSCO' is specifically outlined in Section 18 of Republic Act No. 9136.",
    "id": 209
  },
  {
    "difficulty": "hard",
    "category": "Section Reference",
    "question": "Which specific section of the Electric Power Industry Reform Act of 2001 (EPIRA) details the provisions for 'TRANSCO Concession Contract'?",
    "options": {
      "A": "Section 26",
      "B": "Section 28",
      "C": "Section 21",
      "D": "Section 24"
    },
    "answer": "C",
    "explanation": "The provision for 'TRANSCO Concession Contract' is specifically outlined in Section 21 of Republic Act No. 9136.",
    "id": 210
  },
  {
    "difficulty": "hard",
    "category": "Section Reference",
    "question": "Which specific section of the Electric Power Industry Reform Act of 2001 (EPIRA) details the provisions for 'Retail Competition and Open Access Timeline'?",
    "options": {
      "A": "Section 36",
      "B": "Section 38",
      "C": "Section 31",
      "D": "Section 34"
    },
    "answer": "C",
    "explanation": "The provision for 'Retail Competition and Open Access Timeline' is specifically outlined in Section 31 of Republic Act No. 9136.",
    "id": 211
  },
  {
    "difficulty": "hard",
    "category": "Section Reference",
    "question": "Which specific section of the Electric Power Industry Reform Act of 2001 (EPIRA) details the provisions for 'Cross Ownership limits and Market Power Safeguards'?",
    "options": {
      "A": "Section 50",
      "B": "Section 45",
      "C": "Section 52",
      "D": "Section 48"
    },
    "answer": "B",
    "explanation": "The provision for 'Cross Ownership limits and Market Power Safeguards' is specifically outlined in Section 45 of Republic Act No. 9136.",
    "id": 212
  },
  {
    "difficulty": "hard",
    "category": "Numerical Limits",
    "question": "What is the grid market share cap for any generation company or related group under Section 45(a)?",
    "options": {
      "A": "50% of the installed capacity of the grid",
      "B": "25% of the installed capacity of the grid",
      "C": "15% of the installed capacity of the grid",
      "D": "30% of the installed capacity of the grid"
    },
    "answer": "D",
    "explanation": "Section 45(a) caps the generating capacity of any company at 30% of a grid's installed capacity.",
    "id": 213
  },
  {
    "difficulty": "hard",
    "category": "Numerical Limits",
    "question": "What is the national market share cap for any generation company or related group under Section 45(a)?",
    "options": {
      "A": "30% of the national installed capacity",
      "B": "50% of the national installed capacity",
      "C": "25% of the national installed capacity",
      "D": "15% of the national installed capacity"
    },
    "answer": "C",
    "explanation": "Section 45(a) caps the generating capacity of any company at 25% of the national installed capacity.",
    "id": 214
  },
  {
    "difficulty": "hard",
    "category": "Numerical Limits",
    "question": "What is the maximum bilateral supply contract limit a distribution utility can source from an associated generation firm under Section 45(b)?",
    "options": {
      "A": "50% of its total demand",
      "B": "30% of its total demand",
      "C": "90% of its total demand",
      "D": "25% of its total demand"
    },
    "answer": "A",
    "explanation": "Section 45(b) limits bilateral supply contracts with associated generators to 50% of the DU's total demand.",
    "id": 215
  },
  {
    "difficulty": "hard",
    "category": "Numerical Limits",
    "question": "For the first 5 years of WESM, a distribution utility is prohibited from sourcing more than what percentage of its demand from bilateral contracts under Section 45(c)?",
    "options": {
      "A": "80% of its total demand",
      "B": "50% of its total demand",
      "C": "90% of its total demand",
      "D": "70% of its total demand"
    },
    "answer": "C",
    "explanation": "Section 45(c) states that for the first 5 years of WESM, DUs cannot source more than 90% from bilateral contracts (forcing at least 10% from WESM).",
    "id": 216
  },
  {
    "difficulty": "hard",
    "category": "Numerical Limits",
    "question": "What is the initial term of existence of the PSALM Corporation under Section 50 of EPIRA?",
    "options": {
      "A": "15 years from the effectivity of the Act",
      "B": "10 years from the effectivity of the Act",
      "C": "50 years from the effectivity of the Act",
      "D": "25 years from the effectivity of the Act"
    },
    "answer": "D",
    "explanation": "Section 50 states that the PSALM Corp. shall exist for 25 years from the effectivity of the Act.",
    "id": 217
  },
  {
    "difficulty": "hard",
    "category": "Numerical Limits",
    "question": "What is the term of existence of the Joint Congressional Power Commission (JCPC) under Section 62 of EPIRA?",
    "options": {
      "A": "25 years from the effectivity of the Act",
      "B": "Indefinite, until dissolved by a new Act",
      "C": "10 years from the effectivity of the Act, unless extended",
      "D": "5 years from the effectivity of the Act"
    },
    "answer": "C",
    "explanation": "Section 62 states that the Power Commission (JCPC) shall exist for 10 years, unless extended by law.",
    "id": 218
  },
  {
    "difficulty": "hard",
    "category": "Numerical Limits",
    "question": "What is the maximum duration of the concession contract awarded for the operation and management of TRANSCO's assets?",
    "options": {
      "A": "50 years, non-renewable",
      "B": "30 years, non-renewable",
      "C": "25 years, subject to review and renewal for another 25 years",
      "D": "10 years, renewable indefinitely"
    },
    "answer": "C",
    "explanation": "Section 21 specifies the concession contract is for 25 years, renewable for a maximum of another 25 years.",
    "id": 219
  },
  {
    "difficulty": "hard",
    "category": "Numerical Limits",
    "question": "What is the standard term of office for commissioners of the Energy Regulatory Commission (ERC) after the initial transition period?",
    "options": {
      "A": "Seven (7) years",
      "B": "Six (6) years",
      "C": "Four (4) years",
      "D": "Five (5) years"
    },
    "answer": "A",
    "explanation": "Section 38 states that all subsequent members of the ERC Commission shall have a term of seven (7) years.",
    "id": 220
  },
  {
    "difficulty": "hard",
    "category": "Numerical Limits",
    "question": "Under Section 38, what is the experience requirement for the Philippine Bar member appointed to the ERC?",
    "options": {
      "A": "At least ten (10) years in the active practice of law",
      "B": "At least fifteen (15) years in active practice",
      "C": "At least twenty (20) years in active practice",
      "D": "At least five (5) years in active practice"
    },
    "answer": "A",
    "explanation": "Section 38 requires the lawyer commissioner to have at least 10 years experience in active law practice.",
    "id": 221
  },
  {
    "difficulty": "hard",
    "category": "Numerical Limits",
    "question": "Under Section 38, what is the experience requirement for the CPA member appointed to the ERC?",
    "options": {
      "A": "At least seven (7) years in active practice",
      "B": "At least five (5) years in active practice",
      "C": "At least fifteen (15) years in active practice",
      "D": "At least ten (10) years in the active practice of accountancy"
    },
    "answer": "D",
    "explanation": "Section 38 requires the CPA commissioner to have at least 10 years experience in active accountancy practice.",
    "id": 222
  },
  {
    "difficulty": "hard",
    "category": "Numerical Limits",
    "question": "What is the target percentage of Luzon and Visayas NPC generation capacity that must be privatized before open access can be declared?",
    "options": {
      "A": "At least seventy percent (70%)",
      "B": "At least sixty percent (60%)",
      "C": "At least eighty percent (80%)",
      "D": "At least fifty percent (50%)"
    },
    "answer": "A",
    "explanation": "Section 31(d) requires privatization of at least 70% of NPC generating capacity in Luzon and Visayas before open access.",
    "id": 223
  },
  {
    "difficulty": "hard",
    "category": "Numerical Limits",
    "question": "What is the target percentage of NPC IPP contracts in Luzon and Visayas that must be transferred to IPP Administrators before open access can be declared?",
    "options": {
      "A": "At least fifty percent (50%)",
      "B": "At least seventy percent (70%)",
      "C": "At least eighty percent (80%)",
      "D": "At least ninety percent (90%)"
    },
    "answer": "B",
    "explanation": "Section 31(e) requires transfer of at least 70% of the total energy of NPC IPP contracts in Luzon and Visayas before open access.",
    "id": 224
  },
  {
    "difficulty": "hard",
    "category": "Numerical Limits",
    "question": "For foreign investors, at least what percentage of funds used to acquire TRANSCO or NPC assets must be inwardly remitted?",
    "options": {
      "A": "At least sixty percent (60%)",
      "B": "At least ninety percent (90%)",
      "C": "At least fifty percent (50%)",
      "D": "At least seventy-five percent (75%)"
    },
    "answer": "D",
    "explanation": "Section 32 requires at least 75% of funds used to acquire generation and transmission assets to be inwardly remitted and registered with BSP.",
    "id": 225
  },
  {
    "difficulty": "hard",
    "category": "Numerical Limits",
    "question": "What is the initial threshold of average monthly peak demand for retail competition and open access at the start of implementation?",
    "options": {
      "A": "At least seven hundred fifty kilowatts (750 kW)",
      "B": "At least two (2) megawatts (2 MW)",
      "C": "At least one (1) megawatt (1 MW)",
      "D": "At least five hundred kilowatts (500 kW)"
    },
    "answer": "C",
    "explanation": "Section 31 specifies the initial open access threshold is 1MW.",
    "id": 226
  },
  {
    "difficulty": "hard",
    "category": "Numerical Limits",
    "question": "What is the second open access threshold established two (2) years after the initial phase?",
    "options": {
      "A": "One hundred kilowatts (100 kW)",
      "B": "Five hundred kilowatts (500 kW)",
      "C": "Two hundred kilowatts (200 kW)",
      "D": "Seven hundred fifty kilowatts (750 kW)"
    },
    "answer": "D",
    "explanation": "Section 31 states that 2 years after implementation, the open access threshold is reduced to 750kW.",
    "id": 227
  },
  {
    "difficulty": "hard",
    "category": "Numerical Limits",
    "question": "What is the range of recovery period for stranded debts and stranded contract costs under EPIRA?",
    "options": {
      "A": "Exactly 10 years",
      "B": "Not shorter than 10 years nor longer than 20 years",
      "C": "Not shorter than 15 years nor longer than 25 years",
      "D": "Exactly 25 years"
    },
    "answer": "C",
    "explanation": "Section 33 specifies the stranded debt recovery period is 15 to 25 years.",
    "id": 228
  },
  {
    "difficulty": "hard",
    "category": "Numerical Limits",
    "question": "What is the maximum administrative fine for anti-competitive behavior or market power abuse under Section 46?",
    "options": {
      "A": "Five million pesos (P5,000,000)",
      "B": "Fifty million pesos (P50,000,000)",
      "C": "Ten million pesos (P10,000,000)",
      "D": "One hundred million pesos (P100,000,000)"
    },
    "answer": "B",
    "explanation": "Section 46 provides a maximum administrative fine of Fifty million pesos (P50,000,000) for anti-competitive behavior.",
    "id": 229
  },
  {
    "difficulty": "hard",
    "category": "Numerical Limits",
    "question": "What is the maximum duration for the phase-out of inter-class cross subsidies under Section 74 of EPIRA?",
    "options": {
      "A": "Ten (10) years, non-renewable",
      "B": "Five (5) years, non-renewable",
      "C": "Three (3) years, unless extended by the ERC for one (1) year",
      "D": "One (1) year, non-renewable"
    },
    "answer": "C",
    "explanation": "Section 74 provides that cross subsidies shall be phased out within 3 years, extendable by ERC for a maximum of 1 year.",
    "id": 230
  },
  {
    "difficulty": "hard",
    "category": "Numerical Limits",
    "question": "Within how many years from WESM establishment must generation and distribution companies offer at least 15% of their common shares to the public?",
    "options": {
      "A": "Two (2) years",
      "B": "Five (5) years",
      "C": "Three (3) years",
      "D": "Ten (10) years"
    },
    "answer": "B",
    "explanation": "Section 43(n) requires public offering of at least 15% of common shares within 5 years from WESM establishment.",
    "id": 231
  },
  {
    "difficulty": "hard",
    "category": "Numerical Limits",
    "question": "What is the timeline for the establishment of the Wholesale Electricity Spot Market (WESM) after effectivity of the Act?",
    "options": {
      "A": "Within one (1) year",
      "B": "Within two (2) years",
      "C": "Within three (3) years",
      "D": "Within six (6) months"
    },
    "answer": "A",
    "explanation": "Section 30 requires the creation of WESM within 1 year from the effectivity of the Act.",
    "id": 232
  },
  {
    "difficulty": "hard",
    "category": "Numerical Limits",
    "question": "What percentage of the national wealth tax generated from energy projects is allocated for missionary electrification under Section 59?",
    "options": {
      "A": "Seventy percent (70%)",
      "B": "Ninety percent (90%)",
      "C": "Eighty percent (80%)",
      "D": "Fifty percent (50%)"
    },
    "answer": "C",
    "explanation": "Section 59 allocates 80% of national wealth tax generated from energy resources to missionary electrification.",
    "id": 233
  },
  {
    "difficulty": "hard",
    "category": "Numerical Limits",
    "question": "How many members compose the Joint Congressional Power Commission (JCPC)?",
    "options": {
      "A": "16 members (8 from Senate, 8 from House)",
      "B": "10 members (5 from Senate, 5 from House)",
      "C": "14 members (7 from Senate, 7 from House of Representatives)",
      "D": "12 members (6 from Senate, 6 from House)"
    },
    "answer": "C",
    "explanation": "Section 62 states the JCPC is composed of 14 members, with 7 from Senate and 7 from the House of Representatives.",
    "id": 234
  },
  {
    "difficulty": "hard",
    "category": "Numerical Limits",
    "question": "Who is the Chairman of the Board of Directors of the TRANSCO under Section 11 of EPIRA?",
    "options": {
      "A": "The Secretary of the Department of Finance (DOF)",
      "B": "The Chairman of the ERC",
      "C": "The President of TRANSCO",
      "D": "The Secretary of the Department of Energy (DOE)"
    },
    "answer": "D",
    "explanation": "Section 11 states that the TRANSCO Board is chaired by the Secretary of the Department of Energy.",
    "id": 235
  },
  {
    "difficulty": "hard",
    "category": "Numerical Limits",
    "question": "Who is the Chairman of the Board of Directors of the PSALM Corporation under Section 52 of EPIRA?",
    "options": {
      "A": "The President of PSALM Corporation",
      "B": "The Secretary of the Department of Finance (DOF)",
      "C": "The Governor of the BSP",
      "D": "The Secretary of the Department of Energy (DOE)"
    },
    "answer": "B",
    "explanation": "Section 52 states that the PSALM Board is chaired by the Secretary of the Department of Finance.",
    "id": 236
  },
  {
    "difficulty": "hard",
    "category": "Numerical Limits",
    "question": "Which government agency is tasked with the condonation of the outstanding debts of electric cooperatives under Section 61?",
    "options": {
      "A": "PSALM Corporation",
      "B": "Department of Finance (DOF)",
      "C": "National Electrification Administration (NEA)",
      "D": "Department of Energy (DOE)"
    },
    "answer": "A",
    "explanation": "Section 61 provides that all outstanding financial obligations of electric cooperatives for rural electrification are assumed by PSALM.",
    "id": 237
  },
  {
    "difficulty": "hard",
    "category": "Legal Provisions",
    "question": "Under Section 47, how is the privatization of NPC assets in IPP contracts structured?",
    "options": {
      "A": "PSALM appoints IPP Administrators to manage and sell the contracted energy of NPC IPP contracts",
      "B": "PSALM automatically cancels all existing IPP contracts",
      "C": "All IPP contracts are transferred to distribution utilities directly",
      "D": "NPC is forced to buy back all private IPP plants"
    },
    "answer": "A",
    "explanation": "Section 47 mandates that PSALM manages the IPP contract energy via IPP Administrators.",
    "id": 238
  },
  {
    "difficulty": "hard",
    "category": "Legal Provisions",
    "question": "What is the transition mechanism for stranded contract costs of distribution utilities under Section 33?",
    "options": {
      "A": "They may recover them through the Universal Charge upon petition and approval by the ERC",
      "B": "DUs can charge them directly to residential bills without ERC approval",
      "C": "DUs must absorb 100% of stranded contract costs without recovery",
      "D": "Stranded costs are paid directly by the Department of Finance"
    },
    "answer": "A",
    "explanation": "Section 33 permits DUs to recover stranded contract costs via the Universal Charge after ERC approval.",
    "id": 239
  },
  {
    "difficulty": "hard",
    "category": "Legal Provisions",
    "question": "Under Section 54, what is the administrative structure of the PSALM Corporation?",
    "options": {
      "A": "Managed by a Board of Directors, with a President/CEO running daily operations",
      "B": "Operated as a subsidiary of the National Power Corporation",
      "C": "Under the administration of the Joint Congressional Power Commission",
      "D": "Managed directly by the Secretary of Energy as sole trustee"
    },
    "answer": "A",
    "explanation": "Section 54 outlines the governance of PSALM: a Board of Directors and a President/CEO.",
    "id": 240
  },
  {
    "difficulty": "hard",
    "category": "Legal Provisions",
    "question": "What is the treatment of NPC's outstanding loans under Section 49?",
    "options": {
      "A": "They are condoned by the lending international banks",
      "B": "They are transferred to and assumed by the PSALM Corporation for liquidation",
      "C": "They are paid directly out of the national government's general fund",
      "D": "They are distributed as liabilities to the private concessionaires"
    },
    "answer": "B",
    "explanation": "Section 49 transfers all NPC liabilities, debts, and obligations to PSALM for management and liquidation.",
    "id": 241
  },
  {
    "difficulty": "hard",
    "category": "Legal Provisions",
    "question": "What is the source of funding for the missionary electrification program under Section 34?",
    "options": {
      "A": "A direct tax on power generation companies' revenues",
      "B": "The annual budget of the Department of Energy",
      "C": "Loans from the World Bank and Asian Development Bank",
      "D": "A specific component of the Universal Charge collected from all end-users"
    },
    "answer": "D",
    "explanation": "Section 34 identifies missionary electrification funding as a component of the Universal Charge.",
    "id": 242
  },
  {
    "difficulty": "hard",
    "category": "Legal Provisions",
    "question": "Under Section 43, how are the rates of distribution utilities regulated?",
    "options": {
      "A": "By the distribution utilities themselves based on market demand",
      "B": "By the ERC using performance-based regulation (PBR) or rate-of-return limits",
      "C": "By the JCPC through legislative price caps",
      "D": "By the DOE based on the annual Philippine Energy Plan"
    },
    "answer": "B",
    "explanation": "Section 43 authorizes the ERC to determine and regulate DU rates using modern regulatory methodologies.",
    "id": 243
  },
  {
    "difficulty": "hard",
    "category": "Legal Provisions",
    "question": "Under Section 52, which Cabinet members sit on the Board of Directors of PSALM?",
    "options": {
      "A": "Secretary of Finance, Secretary of Energy, Secretary of Budget, Director of NEDA, Secretary of Justice, Secretary of DTI",
      "B": "All members of the Senate Committee on Energy",
      "C": "Secretary of Energy and Chairman of the ERC only",
      "D": "Secretary of Finance and Governor of the Bangko Sentral only"
    },
    "answer": "A",
    "explanation": "Section 52 lists the board: Secretaries of Finance, Energy, Budget, Justice, DTI, NEDA Director, and PSALM President.",
    "id": 244
  },
  {
    "difficulty": "hard",
    "category": "Legal Provisions",
    "question": "Under Section 31, what is the role of the ERC in the transition to retail competition and open access?",
    "options": {
      "A": "To build transmission lines connecting remote distribution networks",
      "B": "To evaluate the performance of the electricity market and gradually reduce thresholds for contestability",
      "C": "To approve the construction of all new coal-fired power plants",
      "D": "To operate the WESM spot market directly"
    },
    "answer": "B",
    "explanation": "Section 31 tasks the ERC with monitoring the market and decreasing thresholds for contestable customers.",
    "id": 245
  },
  {
    "difficulty": "hard",
    "category": "Legal Provisions",
    "question": "What is the legal effect of Section 44 regarding the Energy Regulatory Board (ERB)?",
    "options": {
      "A": "The ERB remains active as an advisory body to the ERC",
      "B": "The ERB is converted into the National Electrification Administration",
      "C": "The ERB is merged into the Department of Energy as a bureau",
      "D": "The ERB is abolished, and all its powers and functions not inconsistent with the Act are transferred to the ERC"
    },
    "answer": "D",
    "explanation": "Section 44 abolishes the ERB and transfers its consistent functions and assets to the newly created ERC.",
    "id": 246
  },
  {
    "difficulty": "hard",
    "category": "Legal Provisions",
    "question": "Under Section 63, what benefits are provided to employees displaced by the restructuring of the industry?",
    "options": {
      "A": "Automatic employment in the private concessionaire",
      "B": "A lifetime pension equal to 100% of their final basic salary",
      "C": "A lump-sum payment of fifty thousand pesos only",
      "D": "Separation benefits of 1.5 months of basic salary per year of service, funded by PSALM"
    },
    "answer": "D",
    "explanation": "Section 63 details separation benefits for displaced government employees: 1.5 months salary per year of service.",
    "id": 247
  },
  {
    "difficulty": "hard",
    "category": "Legal Provisions",
    "question": "What is the tax exemption status of PSALM Corporation under Section 64?",
    "options": {
      "A": "Exempt from all national and local taxes on the sale and privatization of NPC assets",
      "B": "Exempt from taxes only for the first five years of its existence",
      "C": "Exempt from paying corporate income tax only, but subject to VAT",
      "D": "Subject to all standard taxes without any exemptions"
    },
    "answer": "A",
    "explanation": "Section 64 exempts PSALM from taxes and fees relative to the sale, disposition, and privatization of NPC assets.",
    "id": 248
  },
  {
    "difficulty": "hard",
    "category": "Legal Provisions",
    "question": "Under Section 67, what is the status of local government franchise taxes on distribution utilities?",
    "options": {
      "A": "DUs are completely exempt from all local government taxes and fees",
      "B": "LGUs may impose local franchise taxes on DUs in accordance with the Local Government Code",
      "C": "Local franchise taxes are capped at 0.1% of gross receipts",
      "D": "Local franchise taxes must be approved by the ERC before collection"
    },
    "answer": "B",
    "explanation": "Section 67 preserves the LGU's authority to levy franchise taxes on DUs under the Local Government Code.",
    "id": 249
  },
  {
    "difficulty": "hard",
    "category": "Legal Provisions",
    "question": "What is the purpose of Section 57 regarding National Government Guarantee?",
    "options": {
      "A": "The government guarantees the delivery of electricity to all households",
      "B": "The government guarantees the profits of all private generation companies",
      "C": "The government guarantees the loans of private transmission concessionaires",
      "D": "The government guarantees the payment of all liabilities assumed by PSALM from NPC"
    },
    "answer": "D",
    "explanation": "Section 57 provides the National Government's guarantee for the liabilities and debts assumed by PSALM from NPC.",
    "id": 250
  },
  {
    "difficulty": "hard",
    "category": "Legal Provisions",
    "question": "What is the nature of the Bilateral Contracts Registry in WESM under Section 30?",
    "options": {
      "A": "A database where bilateral contracts are registered for transmission allocation and dispatch coordination",
      "B": "A registry where fuel supply contracts of generators are audited",
      "C": "A market where buyers bid for bilateral contracts on an hourly basis",
      "D": "A public catalog of all residential electricity bills"
    },
    "answer": "A",
    "explanation": "Bilateral contracts are registered in the WESM for dispatch coordination and transmission capacity allocation.",
    "id": 251
  },
  {
    "difficulty": "hard",
    "category": "Legal Provisions",
    "question": "Under Section 21, what are the restrictions on the TRANSCO concessionaire regarding cross-ownership?",
    "options": {
      "A": "The concessionaire and its officials cannot hold interest in any generation company or distribution utility",
      "B": "The concessionaire must own at least 10% of a distribution utility",
      "C": "The concessionaire can own generation plants up to 15% of national capacity",
      "D": "There are no restrictions on cross-ownership for the concessionaire"
    },
    "answer": "A",
    "explanation": "Section 21 and 45 prohibit the TRANSCO concessionaire and its officials from having interest in DUs or generation companies.",
    "id": 252
  },
  {
    "difficulty": "hard",
    "category": "Regulatory Policies",
    "question": "Under Section 47 of EPIRA, what is the maximum percentage of NPC generating assets in Luzon and Visayas that can be owned by a single private group?",
    "options": {
      "A": "50% of the grid, or 40% of the national installed capacity",
      "B": "There are no limits on ownership of privatized NPC assets",
      "C": "15% of the grid, or 10% of the national installed capacity",
      "D": "30% of the grid, or 25% of the national installed capacity, in line with Section 45"
    },
    "answer": "D",
    "explanation": "Privatized assets are subject to the grid caps (30%) and national caps (25%) of Section 45 (Sec 47).",
    "id": 253
  },
  {
    "difficulty": "hard",
    "category": "Regulatory Policies",
    "question": "Under Section 56, which of the following is considered a claim against PSALM?",
    "options": {
      "A": "The administrative budget of the JCPC",
      "B": "Outstanding debts of private distribution utilities to suppliers",
      "C": "Local franchise taxes of distribution utilities",
      "D": "NPC liabilities transferred to PSALM, outstanding debts of NPC, and stranded contract costs"
    },
    "answer": "D",
    "explanation": "Section 56 details claims against PSALM, which include transferred NPC liabilities, debts, and stranded contract costs.",
    "id": 254
  },
  {
    "difficulty": "hard",
    "category": "Regulatory Policies",
    "question": "Under Section 63, what is the formula for the separation benefits of displaced government employees?",
    "options": {
      "A": "A flat rate of one hundred thousand pesos",
      "B": "2.0 months of basic salary per year of service",
      "C": "1.0 month of basic salary per year of service",
      "D": "1.5 months of basic salary per year of service"
    },
    "answer": "D",
    "explanation": "Section 63 details separation benefits: 1.5 months of basic salary per year of service.",
    "id": 255
  },
  {
    "difficulty": "hard",
    "category": "Regulatory Policies",
    "question": "What is the percentage of national wealth tax allocated to local government units for energy resource hosting?",
    "options": {
      "A": "Eighty percent (80%) is utilized to lower electricity rates in the hosting region",
      "B": "One hundred percent (100%) is paid directly to the provincial governor",
      "C": "Thirty percent (30%) is paid to the generation company",
      "D": "Fifty percent (50%) is used for LGU administrative budgets"
    },
    "answer": "A",
    "explanation": "Section 59 allocates 80% of national wealth tax from energy resources to lower electricity rates in hosting communities.",
    "id": 256
  },
  {
    "difficulty": "hard",
    "category": "Regulatory Policies",
    "question": "Under the EPIRA IRR, within how many days must the ERC resolve rate applications?",
    "options": {
      "A": "Within 180 days from filing",
      "B": "Within 90 days from filing",
      "C": "Within 270 days from filing, otherwise provisional rates may apply",
      "D": "Within one year from filing"
    },
    "answer": "C",
    "explanation": "The IRR Rule 19 specifies that rate applications must be resolved within 270 days from filing.",
    "id": 257
  },
  {
    "difficulty": "hard",
    "category": "Regulatory Policies",
    "question": "Under EPIRA IRR Rule 11, what is the definition of 'market power'?",
    "options": {
      "A": "The ability of a participant to maintain prices above competitive levels for a significant period",
      "B": "The legal right of a distribution utility to distribute power",
      "C": "The high voltage level of the transmission backbone grid",
      "D": "The physical capacity of a generator to supply the entire grid"
    },
    "answer": "A",
    "explanation": "Rule 11 defines market power as the ability to maintain prices above competitive levels for a significant period of time.",
    "id": 258
  },
  {
    "difficulty": "hard",
    "category": "Regulatory Policies",
    "question": "Under what conditions can a distribution utility source more than 50% of its demand from an associated generator?",
    "options": {
      "A": "Only if there are no other generators connected to the grid",
      "B": "There are no conditions, DUs are free to source up to 100%",
      "C": "Only if approved by the local LGU council",
      "D": "Only for bilateral supply contracts entered into prior to the effectivity of the Act"
    },
    "answer": "D",
    "explanation": "Section 45(b) exempts bilateral contracts entered into before the Act's effectivity from the 50% associate limit.",
    "id": 259
  },
  {
    "difficulty": "hard",
    "category": "Regulatory Policies",
    "question": "Who oversees the implementation of the transition plans for the privatization of TRANSCO?",
    "options": {
      "A": "The governor of the Bangko Sentral ng Pilipinas",
      "B": "PSALM and the Joint Congressional Power Commission (JCPC)",
      "C": "The Department of Energy Secretary directly and solely",
      "D": "The Board of Directors of TRANSCO solely"
    },
    "answer": "B",
    "explanation": "PSALM manages the privatization under oversight of the JCPC and the President (Sec 47/62).",
    "id": 260
  },
  {
    "difficulty": "hard",
    "category": "Regulatory Policies",
    "question": "What is the primary purpose of the Special Trust Fund created for the Universal Charge?",
    "options": {
      "A": "To subsidize the electricity usage of all government agencies",
      "B": "To fund the build-up of national gold reserves under the BSP",
      "C": "To ensure that the universal charge funds are utilized solely for their designated purposes",
      "D": "To pay the dividends to stockholders of private generators"
    },
    "answer": "C",
    "explanation": "Section 34 requires a Special Trust Fund to ensure UC funds are used strictly for their legislative purposes.",
    "id": 261
  },
  {
    "difficulty": "hard",
    "category": "Regulatory Policies",
    "question": "What is the legal penalty for a company officer who knowingly consents to anti-competitive behavior under Section 46?",
    "options": {
      "A": "Imprisonment of 5 to 10 years in national penitentiary",
      "B": "Automatic lifetime ban from working in the power industry",
      "C": "Imprisonment of 1 to 2 years and/or administrative fines",
      "D": "A flat fine of ten thousand pesos only"
    },
    "answer": "C",
    "explanation": "Section 46 provides a penalty of 1 to 2 years imprisonment and/or fines for consenting officers.",
    "id": 262
  },
  {
    "difficulty": "hard",
    "category": "Regulatory Policies",
    "question": "Under Section 28, who has the authority to declare that the five statutory conditions for Open Access have been met?",
    "options": {
      "A": "The Energy Regulatory Commission (ERC)",
      "B": "The JCPC Co-chairmen",
      "C": "The President of the Philippines",
      "D": "The Secretary of Energy"
    },
    "answer": "A",
    "explanation": "Section 31 tasks the ERC with declaring the start of Open Access once conditions are satisfied.",
    "id": 263
  },
  {
    "difficulty": "hard",
    "category": "Regulatory Policies",
    "question": "Under Section 21, what is the maximum duration of the concession contract awarded for TRANSCO's assets?",
    "options": {
      "A": "50 years, non-renewable",
      "B": "30 years, non-renewable",
      "C": "10 years, renewable indefinitely",
      "D": "25 years, subject to review and renewal for another 25 years"
    },
    "answer": "D",
    "explanation": "Section 21 specifies the concession is for 25 years, renewable for a maximum of another 25 years.",
    "id": 264
  },
  {
    "difficulty": "hard",
    "category": "Regulatory Policies",
    "question": "Under Section 33, what are 'stranded debts of NPC'?",
    "options": {
      "A": "Outstanding bills of distribution utilities to NPC",
      "B": "Unpaid NPC financial obligations not covered by the proceeds of asset privatization",
      "C": "NPC debts paid fully by the concessions of TRANSCO",
      "D": "Debts incurred by NPC in building private generation facilities"
    },
    "answer": "B",
    "explanation": "Stranded debts are the unpaid obligations of NPC not cleared by asset sales.",
    "id": 265
  },
  {
    "difficulty": "hard",
    "category": "Regulatory Policies",
    "question": "Under Section 34, what is the source of funding for SPUG's missionary electrification?",
    "options": {
      "A": "Loans from the World Bank",
      "B": "Direct subsidies from the Department of Energy's budget",
      "C": "The missionary electrification component of the Universal Charge",
      "D": "A 10% tax on the net income of private generators"
    },
    "answer": "C",
    "explanation": "SPUG is funded by the missionary electrification universal charge and local tariff revenues.",
    "id": 266
  },
  {
    "difficulty": "hard",
    "category": "Regulatory Policies",
    "question": "Under Section 37, who supervises the WESM Market Operator's compliance with WESM rules?",
    "options": {
      "A": "The National Transmission Corporation (TRANSCO)",
      "B": "The Department of Finance (DOF)",
      "C": "The ERC, in coordination with the DOE",
      "D": "The JCPC"
    },
    "answer": "C",
    "explanation": "The ERC regulates WESM and monitors operator compliance with rules.",
    "id": 267
  },
  {
    "difficulty": "hard",
    "category": "Regulatory Policies",
    "question": "Under Section 38, what is the term of office of the ERC Chairman appointed under the Act?",
    "options": {
      "A": "Ten (10) years, non-renewable",
      "B": "Five (5) years, renewable once",
      "C": "Seven (7) years, with no reappointment",
      "D": "Six (6) years, with no reappointment"
    },
    "answer": "C",
    "explanation": "Section 38 provides a 7-year term for commissioners, with no reappointment.",
    "id": 268
  },
  {
    "difficulty": "hard",
    "category": "Regulatory Policies",
    "question": "Under Section 41, what is the treatment of cross-subsidization between grids?",
    "options": {
      "A": "Inter-regional grid cross subsidies must be phased out within the transition period",
      "B": "They are maintained permanently to support less viable grids",
      "C": "They are doubled to accelerate rural electrification",
      "D": "They are funded out of the environmental charge"
    },
    "answer": "A",
    "explanation": "Section 74 mandates the phase-out of all inter-regional and intra-regional cross subsidies.",
    "id": 269
  },
  {
    "difficulty": "hard",
    "category": "Regulatory Policies",
    "question": "Under Section 45, what constitutes a 'related group' for market share cap calculations?",
    "options": {
      "A": "A company's business interests, including subsidiaries, affiliates, and relatives within the 4th degree",
      "B": "Companies operating in the same municipal franchise area",
      "C": "Only companies that share the exact same board directors",
      "D": "A joint venture between a private firm and a LGU"
    },
    "answer": "A",
    "explanation": "Section 45 defines related group to include subsidiaries, affiliates, and relatives within the 4th civil degree.",
    "id": 270
  },
  {
    "difficulty": "hard",
    "category": "Regulatory Policies",
    "question": "Under Section 46, who has the authority to file criminal charges for anti-competitive behavior in court?",
    "options": {
      "A": "The National Power Corporation",
      "B": "The Department of Justice (DOJ), after preliminary investigation",
      "C": "The ERC directly as a court",
      "D": "The Joint Congressional Power Commission (JCPC)"
    },
    "answer": "B",
    "explanation": "Criminal prosecution is handled by the DOJ and regular courts.",
    "id": 271
  },
  {
    "difficulty": "hard",
    "category": "Regulatory Policies",
    "question": "Under Section 47, which assets of the NPC are excluded from transfer to PSALM?",
    "options": {
      "A": "The high-voltage transmission lines of Luzon",
      "B": "All geothermal generation complexes",
      "C": "NPC real estate assets in Metro Manila",
      "D": "Assets of the Small Power Utilities Group (SPUG) and municipal isolated grids"
    },
    "answer": "D",
    "explanation": "SPUG assets are retained by NPC to perform missionary electrification, hence excluded from PSALM transfer.",
    "id": 272
  },
  {
    "difficulty": "hard",
    "category": "Regulatory Policies",
    "question": "Under Section 49, what is the capitalization of the PSALM Corporation?",
    "options": {
      "A": "Ten billion pesos (P10,000,000,000)",
      "B": "It is a government corporation with no share capital, funded by asset sales and universal charges",
      "C": "One hundred billion pesos (P100,000,000,000)",
      "D": "Fifty billion pesos (P50,000,000,000)"
    },
    "answer": "B",
    "explanation": "PSALM is a non-stock government corporation created to manage asset privatization and debts.",
    "id": 273
  },
  {
    "difficulty": "hard",
    "category": "Regulatory Policies",
    "question": "Under Section 61, who administers the condoned debts of electric cooperatives?",
    "options": {
      "A": "PSALM Corporation, which assumes the debts from NEA",
      "B": "The Bureau of Internal Revenue (BIR)",
      "C": "The Department of Energy (DOE)",
      "D": "The local provincial government units"
    },
    "answer": "A",
    "explanation": "Section 61 provides that outstanding debts of electric cooperatives are assumed by PSALM.",
    "id": 274
  },
  {
    "difficulty": "hard",
    "category": "Regulatory Policies",
    "question": "Under Section 63, what is the separation package for displaced government employees?",
    "options": {
      "A": "1.0 month of basic salary per year of service",
      "B": "2.0 months of basic salary per year of service",
      "C": "A flat rate of one hundred thousand pesos",
      "D": "1.5 months of basic salary per year of service"
    },
    "answer": "D",
    "explanation": "Section 63 details separation benefits: 1.5 months of basic salary per year of service.",
    "id": 275
  },
  {
    "difficulty": "hard",
    "category": "Regulatory Policies",
    "question": "Under Section 59, what is the national wealth tax allocation used for?",
    "options": {
      "A": "To build new transmission substations in Metro Manila",
      "B": "To pay the debts of private generation companies",
      "C": "To pay the salaries of PSALM employees",
      "D": "To fund missionary electrification and local community development"
    },
    "answer": "D",
    "explanation": "Section 59 allocates the 80% national wealth tax for missionary electrification and local development.",
    "id": 276
  },
  {
    "difficulty": "hard",
    "category": "Regulatory Policies",
    "question": "Under Section 10, who pays for the subtransmission assets acquired from TRANSCO?",
    "options": {
      "A": "The private concessionaire of TRANSCO",
      "B": "The national government through the general appropriations act",
      "C": "The acquiring distribution utilities through payment schedules approved by the ERC",
      "D": "The end-users through a new subtransmission universal charge"
    },
    "answer": "C",
    "explanation": "Section 10 states that DUs pay for subtransmission assets under ERC-approved terms.",
    "id": 277
  },
  {
    "difficulty": "hard",
    "category": "Regulatory Policies",
    "question": "Under Section 14, who is eligible to avail of the lifeline rate in a distribution utility?",
    "options": {
      "A": "All residential customers, regardless of their income level",
      "B": "Government hospitals and public schools only",
      "C": "Agricultural cooperatives and small farms only",
      "D": "Low-income captive market end-users, defined based on consumption thresholds set by the ERC"
    },
    "answer": "D",
    "explanation": "Lifeline rates are for low-income captive end-users under ERC-approved consumption caps.",
    "id": 278
  },
  {
    "difficulty": "hard",
    "category": "Regulatory Policies",
    "question": "Under Section 11, what is the composition of the Board of Directors of TRANSCO?",
    "options": {
      "A": "Ten (10) members, representing private generation companies",
      "B": "Five (5) members, chaired by the President of TRANSCO",
      "C": "Seven (7) members: Secretary of DOE (Chair), Secretary of DOF, and five (5) members appointed by the President",
      "D": "Three (3) members from the Energy Regulatory Commission"
    },
    "answer": "C",
    "explanation": "Section 11 specifies the TRANSCO Board: 7 members, with the DOE Secretary as Chairman.",
    "id": 279
  },
  {
    "difficulty": "hard",
    "category": "Regulatory Policies",
    "question": "Under Section 39, how are the salaries of the ERC Chairman and Commissioners determined?",
    "options": {
      "A": "They are equivalent to the compensation of the Presiding Justice and Associate Justices of the Court of Appeals",
      "B": "They are equal to the salary of the Secretary of Energy",
      "C": "They are determined by the Board of Directors of PSALM",
      "D": "They are set directly by the DBM in the salary standardization law"
    },
    "answer": "A",
    "explanation": "Section 39 states that the ERC Chairman receives compensation equal to the Presiding Justice of the Court of Appeals, and Commissioners equal to Associate Justices.",
    "id": 280
  },
  {
    "difficulty": "hard",
    "category": "Regulatory Policies",
    "question": "What is the quorum requirement for the ERC Commission to conduct business under Section 40?",
    "options": {
      "A": "Three (3) members, including the Chairman, constitute a quorum",
      "B": "Four (4) members, including the CPA and Lawyer members",
      "C": "All five (5) members must be present",
      "D": "A simple majority of three (3) members, regardless of who they are"
    },
    "answer": "A",
    "explanation": "Section 40 specifies that three (3) members of the Commission shall constitute a quorum for the transaction of business.",
    "id": 281
  },
  {
    "difficulty": "hard",
    "category": "Regulatory Policies",
    "question": "Under Section 46, who is criminally liable if the offender of anti-competitive behavior is a corporation?",
    "options": {
      "A": "The President, directors, managers, or officers who consented to the violation",
      "B": "All stockholders of the corporation",
      "C": "The corporation itself only, with no individual liability",
      "D": "The Secretary of Energy as the supervisor"
    },
    "answer": "A",
    "explanation": "Section 46 states that if the offender is a corporation, the partners, directors, or officers who authorized or consented to the violation are criminally liable.",
    "id": 282
  },
  {
    "difficulty": "hard",
    "category": "Regulatory Policies",
    "question": "What is the mandate of the ERC under Section 41 regarding the promotion of competition?",
    "options": {
      "A": "To purchase generation assets from private companies",
      "B": "To dictate which suppliers a contestable customer must choose",
      "C": "To monitor and prevent market power abuse, anti-competitive behavior, and cross-subsidization",
      "D": "To construct public power generation plants"
    },
    "answer": "C",
    "explanation": "Section 41 tasks the ERC with promoting competition and preventing market abuse or anti-competitive behavior.",
    "id": 283
  },
  {
    "difficulty": "hard",
    "category": "Regulatory Policies",
    "question": "Under Section 47(f), what happens to the geothermal power complexes of NPC during privatization?",
    "options": {
      "A": "They are leased to local electric cooperatives for 99 years",
      "B": "They must remain 100% government-owned under SPUG",
      "C": "They shall be privatized as steam field and power plant packages",
      "D": "They are sold to the Department of Environment"
    },
    "answer": "C",
    "explanation": "Section 47(f) requires geothermal assets to be privatized as integrated packages.",
    "id": 284
  },
  {
    "difficulty": "hard",
    "category": "Regulatory Policies",
    "question": "Under Section 48, how are the energy outputs of NPC's IPP contracts managed during the transition?",
    "options": {
      "A": "Transferred to the local distribution utility for free",
      "B": "Sold directly to WESM by the IPP owners",
      "C": "Managed directly by the DOE's energy planning division",
      "D": "Administered by qualified independent IPP Administrators appointed by PSALM"
    },
    "answer": "D",
    "explanation": "Section 48 mandates that PSALM appoints IPP Administrators to manage NPC IPP contract outputs.",
    "id": 285
  },
  {
    "difficulty": "hard",
    "category": "Regulatory Policies",
    "question": "Under Section 53, what happens to the remaining assets and liabilities of PSALM upon the expiration of its term?",
    "options": {
      "A": "They revert to and are assumed by the National Government",
      "B": "They are transferred to private generation companies",
      "C": "They are liquidated and distributed to electric cooperatives",
      "D": "They are assumed by the Energy Regulatory Commission"
    },
    "answer": "A",
    "explanation": "Section 53 specifies that all assets and outstanding liabilities of PSALM upon its expiration revert to the National Government.",
    "id": 286
  },
  {
    "difficulty": "hard",
    "category": "Regulatory Policies",
    "question": "Under Section 55, what assets constitute the property of the PSALM Corporation?",
    "options": {
      "A": "All transmission assets and wires of TRANSCO",
      "B": "NPC generation assets, real estate, IPP contracts, and proceeds from asset sales",
      "C": "The regulatory fees collected by the ERC",
      "D": "The tax revenues of local government units"
    },
    "answer": "B",
    "explanation": "Section 55 details PSALM properties: NPC generation assets, real estate, IPP contracts, and sale proceeds.",
    "id": 287
  },
  {
    "difficulty": "hard",
    "category": "Regulatory Policies",
    "question": "Under Section 56, which of the following is NOT a claim against the PSALM Corporation?",
    "options": {
      "A": "NPC liabilities transferred to PSALM",
      "B": "Stranded contract costs of NPC",
      "C": "Outstanding debts of private distribution utilities to IPPs",
      "D": "Outstanding debts of NPC assumed by PSALM"
    },
    "answer": "C",
    "explanation": "Section 56 details claims against PSALM. Private DU debts are NOT claims against PSALM.",
    "id": 288
  },
  {
    "difficulty": "hard",
    "category": "Regulatory Policies",
    "question": "Under the EPIRA IRR, which Rule details the role of the NEA?",
    "options": {
      "A": "Rule 13",
      "B": "Rule 15",
      "C": "Rule 18",
      "D": "Rule 17"
    },
    "answer": "B",
    "explanation": "Rule 15 of the EPIRA IRR details the provisions for the NEA.",
    "id": 289
  },
  {
    "difficulty": "hard",
    "category": "Regulatory Policies",
    "question": "Under the EPIRA IRR, which Rule details the administration of IPP Contracts?",
    "options": {
      "A": "Rule 15",
      "B": "Rule 13",
      "C": "Rule 18",
      "D": "Rule 17"
    },
    "answer": "C",
    "explanation": "Rule 18 of the EPIRA IRR details the administration of IPP Contracts.",
    "id": 290
  },
  {
    "difficulty": "hard",
    "category": "Regulatory Policies",
    "question": "Under the EPIRA IRR, which Rule details the privatization of TRANSCO?",
    "options": {
      "A": "Rule 18",
      "B": "Rule 13",
      "C": "Rule 17",
      "D": "Rule 15"
    },
    "answer": "C",
    "explanation": "Rule 17 of the EPIRA IRR details the privatization of TRANSCO.",
    "id": 291
  },
  {
    "difficulty": "hard",
    "category": "Regulatory Policies",
    "question": "What is the percentage cap on foreign ownership of the TRANSCO concessionaire?",
    "options": {
      "A": "Capped at forty percent (40%) under the Constitution",
      "B": "No cap, foreign investors can own 100%",
      "C": "Capped at sixty percent (60%)",
      "D": "Capped at forty-nine percent (49%)"
    },
    "answer": "A",
    "explanation": "The transmission grid is a public utility, capping foreign ownership at 40% under the Constitution.",
    "id": 292
  },
  {
    "difficulty": "hard",
    "category": "Regulatory Policies",
    "question": "Under the EPIRA IRR Rule 11, what is the definition of 'market power'?",
    "options": {
      "A": "The high voltage level of the transmission grid",
      "B": "The legal right of a DU to distribute power",
      "C": "The ability of a participant to maintain prices above competitive levels for a significant period",
      "D": "The physical capacity of a generator to supply the grid"
    },
    "answer": "C",
    "explanation": "Rule 11 defines market power as the ability to maintain prices above competitive levels for a significant period of time.",
    "id": 293
  },
  {
    "difficulty": "hard",
    "category": "Regulatory Policies",
    "question": "Under Section 34, what is the 'equalization of taxes' component of the Universal Charge designed to accomplish?",
    "options": {
      "A": "To refund corporate income taxes to residential consumers",
      "B": "To equalize the national and local taxes imposed on generating companies across different grids",
      "C": "To fund the tax collection audits of the Bureau of Internal Revenue",
      "D": "To eliminate all value-added taxes on electricity consumption"
    },
    "answer": "B",
    "explanation": "The equalization of taxes and royalties is a component of the Universal Charge under Section 34.",
    "id": 294
  },
  {
    "difficulty": "hard",
    "category": "Regulatory Policies",
    "question": "Under Section 47(e), what is the responsibility of the IPP Administrators in relation to WESM?",
    "options": {
      "A": "To bid and trade the capacity of the contracted IPP energy outputs in the spot market",
      "B": "To purchase all WESM generating facilities using government funds",
      "C": "To dictate the electricity rates charged to industrial end-users",
      "D": "To operate the high-voltage transmission lines of Luzon"
    },
    "answer": "A",
    "explanation": "IPP Administrators manage the contracted outputs of NPC IPP contracts, bidding them in WESM (Sec 47).",
    "id": 295
  },
  {
    "difficulty": "hard",
    "category": "Regulatory Policies",
    "question": "Under Section 51, which of the following is NOT a direct power of the PSALM Corporation?",
    "options": {
      "A": "To issue legislative franchises for new transmission grids",
      "B": "To sell and privatize NPC generation assets",
      "C": "To administer the Universal Charge special trust fund",
      "D": "To own and operate NPC assets during transition"
    },
    "answer": "A",
    "explanation": "PSALM manages the privatization and debts of NPC, but only Congress can issue legislative franchises (Sec 51).",
    "id": 296
  },
  {
    "difficulty": "hard",
    "category": "Regulatory Policies",
    "question": "What is the penalty for a private generator that engages in predatory pricing under Section 45?",
    "options": {
      "A": "A flat fine of one hundred thousand pesos only",
      "B": "Suspension of its operations for exactly ten years",
      "C": "Administrative fine of P50,000 to P50,000,000 and possible criminal prosecution",
      "D": "Automatic termination of its Certificate of Compliance with no fines"
    },
    "answer": "C",
    "explanation": "Predatory pricing violates Section 45 safeguards and is punishable under Section 46 fines and imprisonment.",
    "id": 297
  },
  {
    "difficulty": "hard",
    "category": "Regulatory Policies",
    "question": "Under Section 62, how often does the JCPC submit reports to the President and Congress?",
    "options": {
      "A": "Every annual period, detailing the progress of restructuring and privatization",
      "B": "Monthly, outlining all WESM clearing transactions",
      "C": "Every five years, upon review of the PEP",
      "D": "Once at the end of its 10-year existence term"
    },
    "answer": "A",
    "explanation": "The JCPC submits annual reports on EPIRA implementation and restructuring progress (Sec 62).",
    "id": 298
  },
  {
    "difficulty": "hard",
    "category": "Regulatory Policies",
    "question": "Under EPIRA IRR Rule 17, how is the TRANSCO privatization proceeds utilized?",
    "options": {
      "A": "Exclusively used for the liquidation of NPC's stranded debts and liabilities",
      "B": "To fund the administrative operations of the Department of Energy",
      "C": "To reduce the distribution wheeling charges of private utilities",
      "D": "To build new government-owned geothermal power plants"
    },
    "answer": "A",
    "explanation": "Rule 17 of the IRR specifies that TRANSCO concession and asset sale proceeds go to liquidating NPC debts.",
    "id": 299
  },
  {
    "difficulty": "hard",
    "category": "Regulatory Policies",
    "question": "Under EPIRA IRR Rule 12, who reviews the bilateral power supply contracts of private distribution utilities?",
    "options": {
      "A": "The Board of Directors of TRANSCO",
      "B": "The ERC, to ensure that pricing is competitive and has no market power abuse",
      "C": "The Department of Energy Secretary directly",
      "D": "The Joint Congressional Power Commission"
    },
    "answer": "B",
    "explanation": "Rule 12 of the IRR requires the ERC to review DU bilateral power supply contracts to safeguard against anti-competitive rates.",
    "id": 300
  }
];
