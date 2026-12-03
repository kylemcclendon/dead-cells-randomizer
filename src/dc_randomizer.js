const biomes = {
  PQ: {
    id: 'PQ',
    name: 'Prisoner\'s Quarters',
    nextBiomes: [
      ['DA', 'PotC', 'TS'],
      ['DA', 'PotC', 'TS'],
      ['DA', 'PotC', 'TS'],
      ['DA', 'PotC', 'TS'],
      ['DA', 'PotC', 'TS'],
      ['DA', 'PotC', 'TS']
    ],
  },
  DA: {
    id: 'DA',
    name: 'Dilapidated Arboretum',
    nextBiomes: [
      ['PD', 'MotB', 'R'],
      ['PD', 'MotB', 'R'],
      ['PD', 'MotB', 'R'],
      ['PD', 'MotB', 'R'],
      ['PD', 'MotB', 'R'],
      ['PD', 'MotB', 'R'],
    ],
  },
  PotC: {
    id: 'POTC',
    name: 'Promenade of the Condemned',
    nextBiomes: [
      ['MotB', 'O', 'R', 'PD'],
      ['MotB', 'O', 'R', 'PD'],
      ['MotB', 'O', 'R', 'PD'],
      ['MotB', 'O', 'R', 'PD'],
      ['MotB', 'O', 'R', 'PD'],
      ['MotB', 'O', 'R', 'PD'],
    ],
  },
  TS: {
    id: 'TS',
    name: 'Toxic Sewers',
    nextBiomes: [
      ['CP', 'R', 'AS'],
      ['CP', 'R', 'AS'],
      ['CP', 'R', 'AS'],
      ['CP', 'R', 'AS'],
      ['CP', 'R', 'AS'],
      ['CP', 'R', 'AS'],
    ],
  },
  CO: {
    id: 'CO',
    name: 'Castle Outskirts',
    nextBiomes: [
      ['O', 'DC1', 'CP'],
      ['O', 'DC1', 'CP'],
      ['O', 'DC1', 'CP'],
      ['O', 'DC1', 'CP'],
      ['O', 'DC1', 'CP'],
      ['O', 'DC1', 'CP'],
    ],
  },
  PD: {
    id: 'PD',
    name: 'Prison Depths',
    nextBiomes: [
      ['MotB', 'O'],
      ['MotB', 'O', 'AS'],
      ['MotB', 'O', 'AS'],
      ['MotB', 'O', 'AS'],
      ['MotB', 'O', 'AS'],
      ['MotB', 'O', 'AS'],
    ],
  },
  CP: {
    id: 'CP',
    name: 'Corrupted Prison',
    nextBiomes: [
      ['AS', 'DC1'],
      ['AS', 'DC1', 'R'],
      ['AS', 'DC1', 'R'],
      ['AS', 'DC1', 'R'],
      ['AS', 'DC1', 'R'],
      ['AS', 'DC1', 'R'],
    ],
  },
  MotB: {
    id: 'MOTB',
    name: 'Morass of the Banished',
    nextBiomes: [
      ['N'],
      ['N'],
      ['N'],
      ['N'],
      ['N'],
      ['N'],
    ],
  },
  O: {
    id: 'O',
    name: 'Ossuary',
    nextBiomes: [
      ['BB', 'DN'],
      ['BB', 'DN'],
      ['BB', 'DN'],
      ['BB', 'DN'],
      ['BB', 'DN'],
      ['BB', 'DN'],
    ],
  },
  R: {
    id: 'R',
    name: 'Ramparts',
    nextBiomes: [
      ['BB'],
      ['BB'],
      ['BB'],
      ['BB', 'IC'],
      ['BB', 'IC'],
      ['BB', 'IC'],
    ],
  },
  AS: {
    id: 'AS',
    name: 'Ancient Sewers',
    nextBiomes: [
      ['IC'],
      ['IC'],
      ['IC'],
      ['IC'],
      ['IC'],
      ['IC'],
    ],
  },
  DC1: {
    id: 'DC1',
    name: 'Dracula\'s Castle',
    nextBiomes: [
      ['BB', 'DN'],
      ['BB', 'DN'],
      ['BB', 'DN'],
      ['BB', 'DN'],
      ['BB', 'DN'],
      ['BB', 'DN'],
    ],
  },
  N: {
    id: 'N',
    name: 'Nest',
    nextBiomes: [
      ['FS', 'SV', 'G'],
      ['FS', 'SV', 'G'],
      ['FS', 'SV', 'G'],
      ['FS', 'SV', 'G'],
      ['FS', 'SV', 'G'],
      ['FS', 'SV', 'G'],
    ],
  },
  BB: {
    id: 'BB',
    name: 'Black Bridge',
    nextBiomes: [
      ['FS', 'SV', 'SS'],
      ['FS', 'SV', 'SS'],
      ['FS', 'SV', 'SS'],
      ['FS', 'SV', 'SS'],
      ['FS', 'SV', 'SS'],
      ['FS', 'SV', 'SS'],
    ],
  },
  IC: {
    id: 'IC',
    name: 'Insufferable Crypt',
    nextBiomes: [
      ['SS', 'G'],
      ['SS', 'G'],
      ['SS', 'G'],
      ['SS', 'G'],
      ['SS', 'G'],
      ['SS', 'G'],
    ],
  },
  DN: {
    id: 'DN',
    name: 'Defiled Necropolis',
    nextBiomes: [
      ['SV', 'SS', 'G'],
      ['SV', 'SS', 'G'],
      ['SV', 'SS', 'G'],
      ['SV', 'SS', 'G'],
      ['SV', 'SS', 'G'],
      ['SV', 'SS', 'G'],
    ],
  },
  FS: {
    id: 'FS',
    name: 'Fractured Shrines',
    nextBiomes: [
      ['US', 'CT', 'FoS'],
      ['US', 'CT', 'FoS'],
      ['US', 'CT', 'FoS'],
      ['US', 'CT', 'FoS'],
      ['US', 'CT', 'FoS'],
      ['US', 'CT', 'FoS'],
    ],
  },
  SV: {
    id: 'SV',
    name: 'Stilt Village',
    nextBiomes: [
      ['US', 'CT', 'FoS'],
      ['US', 'CT', 'FoS'],
      ['US', 'CT', 'FoS'],
      ['US', 'CT', 'FoS'],
      ['US', 'CT', 'FoS'],
      ['US', 'CT', 'FoS'],
    ],
  },
  SS: {
    id: 'SS',
    name: 'Slumbering Sanctuary',
    nextBiomes: [
      ['CT', 'FoS'],
      ['CT', 'FoS'],
      ['CT', 'FoS', 'C'],
      ['CT', 'FoS', 'C'],
      ['CT', 'FoS', 'C'],
      ['CT', 'FoS', 'C'],
    ],
  },
  G: {
    id: 'G',
    name: 'Graveyard',
    nextBiomes: [
      ['US', 'FoS', 'C'],
      ['US', 'FoS', 'C'],
      ['US', 'FoS', 'C'],
      ['US', 'FoS', 'C'],
      ['US', 'FoS', 'C'],
      ['US', 'FoS', 'C'],
    ],
  },
  US: {
    id: 'US',
    name: 'Undying Shores',
    nextBiomes: [
      ['M'],
      ['M'],
      ['M'],
      ['M'],
      ['M'],
      ['M'],
    ],
  },
  CT: {
    id: 'CT',
    name: 'Clock Tower',
    nextBiomes: [
      ['CR'],
      ['CR'],
      ['CR'],
      ['CR'],
      ['CR'],
      ['CR'],
    ],
  },
  FoS: {
    id: 'FoS',
    name: 'Forgotten Sepulcher',
    nextBiomes: [
      ['CR'],
      ['CR'],
      ['CR', 'GH'],
      ['CR', 'GH'],
      ['CR', 'GH'],
      ['CR', 'GH'],
    ],
  },
  C: {
    id: 'C',
    name: 'Cavern',
    nextBiomes: [
      ['M', 'GH'],
      ['M', 'GH'],
      ['M', 'GH'],
      ['M', 'GH'],
      ['M', 'GH'],
      ['M', 'GH'],
    ],
  },
  M: {
    id: 'M',
    name: 'Mausoleum',
    nextBiomes: [
      ['IS', 'DD', 'HPC', 'DC2'],
      ['IS', 'DD', 'HPC', 'DC2'],
      ['IS', 'DD', 'HPC', 'DC2'],
      ['IS', 'DD', 'HPC', 'DC2'],
      ['IS', 'DD', 'HPC', 'DC2'],
      ['IS', 'DD', 'HPC', 'DC2'],
    ],
  },
  CR: {
    id: 'CR',
    name: 'Clock Room',
    nextBiomes: [
      ['IS', 'DD', 'HPC', 'DC2'],
      ['IS', 'DD', 'HPC', 'DC2'],
      ['IS', 'DD', 'HPC', 'DC2'],
      ['IS', 'DD', 'HPC', 'DC2'],
      ['IS', 'DD', 'HPC', 'DC2'],
      ['IS', 'DD', 'HPC', 'DC2'],
    ],
  },
  GH: {
    id: 'GH',
    name: 'Guardian\'s Haven',
    nextBiomes: [
      ['IS', 'DD', 'HPC', 'DC2', 'TR'],
      ['IS', 'DD', 'HPC', 'DC2', 'TR'],
      ['IS', 'DD', 'HPC', 'DC2', 'TR'],
      ['IS', 'DD', 'HPC', 'DC2', 'TR'],
      ['IS', 'DD', 'HPC', 'DC2', 'TR'],
      ['IS', 'DD', 'HPC', 'DC2', 'TR'],
    ],
  },
  IS: {
    id: 'IS',
    name: 'Infested Shipwreck',
    nextBiomes: [
      ['L'],
      ['L'],
      ['L'],
      ['L'],
      ['L'],
      ['L'],
    ],
  },
  DD: {
    id: 'DD',
    name: 'Derelict Distillery',
    nextBiomes: [
      ['L', 'TR'],
      ['L', 'TR'],
      ['L', 'TR'],
      ['L', 'TR'],
      ['L', 'TR'],
      ['L', 'TR'],
    ],
  },
  HPC: {
    id: 'HPC',
    name: 'High Peak Castle',
    nextBiomes: [
      ['TR', 'MK'],
      ['TR', 'MK'],
      ['TR', 'MK'],
      ['TR', 'MK'],
      ['TR', 'MK'],
      ['TR', 'MK'],
    ],
  },
  DC2: {
    id: 'DC2',
    name: 'Dracula\'s Castle',
    nextBiomes: [
      ['MK'],
      ['MK'],
      ['MK'],
      ['MK'],
      ['MK'],
      ['MK'],
    ],
  },
  L: {
    id: 'L',
    name: 'Lighthouse',
    nextBiomes: [
      ['TC'],
      ['TC'],
      ['TC'],
      ['TC'],
      ['TC'],
      ['TC'],
    ],
  },
  TR: {
    id: 'TR',
    name: 'Throne Room',
    nextBiomes: [
      [],
      [],
      [],
      [],
      [],
      ['TA'],
    ],
  },
  MK: {
    id: 'MK',
    name: 'Master\'s Keep',
    nextBiomes: [],
  },
  TC: {
    id: 'TC',
    name: 'The Crown',
    nextBiomes: [],
  },
  TA: {
    id: 'TA',
    name: 'The Astrolab',
    nextBiomes: [
      [],
      [],
      [],
      [],
      [],
      ['TO'],
    ],
  },
  TO: {
    id: 'TO',
    name: 'The Observatory',
    nextBiomes: [],
  },
}

export const mutationsByClass = {
  Brutality: ['Adrenaline', 'Combo', 'Frenzy', 'Initiative', 'Killer Instinct', 'Melee', 'Open Wounds', 'Porcupack', 'Predator', 'Scheme', 'Tainted Flask', 'Vengeance'],
  Tactics: ['Acrobatipack', 'Barbed Tips', 'Crow\'s Foot', 'Hunter\'s Instinct', 'Networking', 'Parting Gift', 'Point Blank', 'Ranger\'s Gear', 'Ripper', 'Support', 'Tactical Retreat', 'Tranquility'],
  Survival: ['Armadillopack', 'Berserker', 'Blind Faith', 'Counterattack', 'Extended Healing', 'Gastronomy', 'Heart of Ice', 'Kill Rhythm', 'Necromancy', 'Soldier\'s Resistance', 'Spite', 'What Doesn\'t Kill Me'],
  General: ['Acceptance', 'Alienation', 'Ammo', 'Cursed Flask', 'Damned Vigor', 'Dead Inside', 'Demon Strength', 'Disengagement', 'Emergency Triage', 'Frostbite', 'Get Rich Quick', 'Gold Plating', 'Instinct of the Master of Arms', 'Masochist', 'Midas\' Blood', 'No Mercy', 'Recovery', 'Velocity', 'Wish', 'Ygdar Oris Li Ox'],
}

const MUTATION_COUNT = 3

const randomize = (options = { randomTube: true, gameClass: null, bSC: [true, false, false, false, false, false], visitBank: 'Never', sidePaths: false }) => {
  const tube = options.randomTube ? Math.floor(Math.random() * 4) + 1 : 1
  const gameClasses = options.gameClasses
  const mustVisitBank = options.visitBank === 'Always' || (options.visitBank === 'Random' && Math.random() < 0.5)
  const visitSidePaths = options.visitSidePaths

  const getBossStemCell = () => {
    const cells = []
    options.bSC.forEach((val, index) => {
      if (val) {
        cells.push(index)
      }
    })
    if (cells.length === 0) {
      return 0
    }

    return cells[Math.floor(Math.random() * cells.length)]
  }

  const getGameClass = () => {
    const gameClassNames = ['Brutality', 'Tactics', 'Survival']

    const filteredClassNames = gameClassNames.filter((value, index) => gameClasses[index])

    if (filteredClassNames.length === 0) {
      return gameClassNames[Math.floor(Math.random() * gameClassNames.length)]
    }

    return filteredClassNames[Math.floor(Math.random() * filteredClassNames.length)]
  }

  const bossStemCell = getBossStemCell()

  const getPath = () => {
    const paths = []
    let biome = biomes['PQ']
    let hasVisitedDraculasCastle = false

    do {
      let nextBiomesForBSC = biome.nextBiomes[bossStemCell]
      if (hasVisitedDraculasCastle && nextBiomesForBSC.includes('DC2')) {
        nextBiomesForBSC = nextBiomesForBSC.filter((b) => b !== 'DC2')
      }

      if (nextBiomesForBSC.length === 0) {
        break
      }

      let nextBiomeId
      const nextBiomesContainsSidePaths = nextBiomesForBSC.includes('PD') || nextBiomesForBSC.includes('CP')

      if (!nextBiomesContainsSidePaths || visitSidePaths === 'Random') {
        nextBiomeId = nextBiomesForBSC[Math.floor(Math.random() * nextBiomesForBSC.length)]
      } else if ((nextBiomesForBSC.includes('PD') || nextBiomesForBSC.includes('CP'))) {
        if (visitSidePaths === 'Never') {
          const filteredBiomes = nextBiomesForBSC.filter((b) => b !== 'PD' && b !== 'CP')
          nextBiomeId = filteredBiomes[Math.floor(Math.random() * filteredBiomes.length)]
        }
        else {
          nextBiomeId = nextBiomesForBSC.includes('PD') ? 'PD' : 'CP'
        }
      }

      paths.push(biome.name)
      biome = biomes[nextBiomeId]

      if (biome.id === 'DC1') {
        hasVisitedDraculasCastle = true
      }
    } while (biome.nextBiomes.length > 0)

    paths.push(biome.name)

    return paths
  }

  const path = getPath()

  const gameClass = getGameClass()

  const getMutations = () => {
    let pool = options.mutations || []
    if (options.classMutationsOnly) {
      pool = pool.filter((m) => mutationsByClass[gameClass].includes(m) || mutationsByClass.General.includes(m))
    }

    // Fisher-Yates shuffle, then take the first few
    const shuffled = [...pool]
    for (let i = shuffled.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1))
      ;[shuffled[i], shuffled[j]] = [shuffled[j], shuffled[i]]
    }
    return shuffled.slice(0, MUTATION_COUNT)
  }

  return {
    bossStemCell,
    tube: !options.randomTube ? 'Any' : tube,
    gameClass,
    mustVisitBank,
    path,
    mutations: options.randomizeMutations ? getMutations() : null,
  }
}

export default randomize
