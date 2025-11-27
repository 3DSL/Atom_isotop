
/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
*/

// Element data database
const ELEMENTS: Record<number, { s: string; ru: string; en: string }> = {
    1: { s: 'H', ru: 'Водород', en: 'Hydrogen' },
    2: { s: 'He', ru: 'Гелий', en: 'Helium' },
    3: { s: 'Li', ru: 'Литий', en: 'Lithium' },
    4: { s: 'Be', ru: 'Бериллий', en: 'Beryllium' },
    5: { s: 'B', ru: 'Бор', en: 'Boron' },
    6: { s: 'C', ru: 'Углерод', en: 'Carbon' },
    7: { s: 'N', ru: 'Азот', en: 'Nitrogen' },
    8: { s: 'O', ru: 'Кислород', en: 'Oxygen' },
    9: { s: 'F', ru: 'Фтор', en: 'Fluorine' },
    10: { s: 'Ne', ru: 'Неон', en: 'Neon' },
    11: { s: 'Na', ru: 'Натрий', en: 'Sodium' },
    12: { s: 'Mg', ru: 'Магний', en: 'Magnesium' },
    13: { s: 'Al', ru: 'Алюминий', en: 'Aluminium' },
    14: { s: 'Si', ru: 'Кремний', en: 'Silicon' },
    15: { s: 'P', ru: 'Фосфор', en: 'Phosphorus' },
    16: { s: 'S', ru: 'Сера', en: 'Sulfur' },
    17: { s: 'Cl', ru: 'Хлор', en: 'Chlorine' },
    18: { s: 'Ar', ru: 'Аргон', en: 'Argon' },
    19: { s: 'K', ru: 'Калий', en: 'Potassium' },
    20: { s: 'Ca', ru: 'Кальций', en: 'Calcium' },
    21: { s: 'Sc', ru: 'Скандий', en: 'Scandium' },
    22: { s: 'Ti', ru: 'Титан', en: 'Titanium' },
    23: { s: 'V', ru: 'Ванадий', en: 'Vanadium' },
    24: { s: 'Cr', ru: 'Хром', en: 'Chromium' },
    25: { s: 'Mn', ru: 'Марганец', en: 'Manganese' },
    26: { s: 'Fe', ru: 'Железо', en: 'Iron' },
    27: { s: 'Co', ru: 'Кобальт', en: 'Cobalt' },
    28: { s: 'Ni', ru: 'Никель', en: 'Nickel' },
    29: { s: 'Cu', ru: 'Медь', en: 'Copper' },
    30: { s: 'Zn', ru: 'Цинк', en: 'Zinc' },
    31: { s: 'Ga', ru: 'Галлий', en: 'Gallium' },
    32: { s: 'Ge', ru: 'Германий', en: 'Germanium' },
    33: { s: 'As', ru: 'Мышьяк', en: 'Arsenic' },
    34: { s: 'Se', ru: 'Селен', en: 'Selenium' },
    35: { s: 'Br', ru: 'Бром', en: 'Bromine' },
    36: { s: 'Kr', ru: 'Криптон', en: 'Krypton' },
    37: { s: 'Rb', ru: 'Рубидий', en: 'Rubidium' },
    38: { s: 'Sr', ru: 'Стронций', en: 'Strontium' },
    39: { s: 'Y', ru: 'Иттрий', en: 'Yttrium' },
    40: { s: 'Zr', ru: 'Цирконий', en: 'Zirconium' },
    41: { s: 'Nb', ru: 'Ниобий', en: 'Niobium' },
    42: { s: 'Mo', ru: 'Молибден', en: 'Molybdenum' },
    43: { s: 'Tc', ru: 'Технеций', en: 'Technetium' },
    44: { s: 'Ru', ru: 'Рутений', en: 'Ruthenium' },
    45: { s: 'Rh', ru: 'Родий', en: 'Rhodium' },
    46: { s: 'Pd', ru: 'Палладий', en: 'Palladium' },
    47: { s: 'Ag', ru: 'Серебро', en: 'Silver' },
    48: { s: 'Cd', ru: 'Кадмий', en: 'Cadmium' },
    49: { s: 'In', ru: 'Индий', en: 'Indium' },
    50: { s: 'Sn', ru: 'Олово', en: 'Tin' },
    51: { s: 'Sb', ru: 'Сурьма', en: 'Antimony' },
    52: { s: 'Te', ru: 'Теллур', en: 'Tellurium' },
    53: { s: 'I', ru: 'Иод', en: 'Iodine' },
    54: { s: 'Xe', ru: 'Ксенон', en: 'Xenon' },
    55: { s: 'Cs', ru: 'Цезий', en: 'Cesium' },
    56: { s: 'Ba', ru: 'Барий', en: 'Barium' },
    57: { s: 'La', ru: 'Лантан', en: 'Lanthanum' },
    58: { s: 'Ce', ru: 'Церий', en: 'Cerium' },
    59: { s: 'Pr', ru: 'Празеодим', en: 'Praseodymium' },
    60: { s: 'Nd', ru: 'Неодим', en: 'Neodymium' },
    61: { s: 'Pm', ru: 'Прометий', en: 'Promethium' },
    62: { s: 'Sm', ru: 'Самарий', en: 'Samarium' },
    63: { s: 'Eu', ru: 'Европий', en: 'Europium' },
    64: { s: 'Gd', ru: 'Гадолиний', en: 'Gadolinium' },
    65: { s: 'Tb', ru: 'Тербий', en: 'Terbium' },
    66: { s: 'Dy', ru: 'Диспрозий', en: 'Dysprosium' },
    67: { s: 'Ho', ru: 'Гольмий', en: 'Holmium' },
    68: { s: 'Er', ru: 'Эрбий', en: 'Erbium' },
    69: { s: 'Tm', ru: 'Тулий', en: 'Thulium' },
    70: { s: 'Yb', ru: 'Иттербий', en: 'Ytterbium' },
    71: { s: 'Lu', ru: 'Лютеций', en: 'Lutetium' },
    72: { s: 'Hf', ru: 'Гафний', en: 'Hafnium' },
    73: { s: 'Ta', ru: 'Тантал', en: 'Tantalum' },
    74: { s: 'W', ru: 'Вольфрам', en: 'Tungsten' },
    75: { s: 'Re', ru: 'Рений', en: 'Rhenium' },
    76: { s: 'Os', ru: 'Осмий', en: 'Osmium' },
    77: { s: 'Ir', ru: 'Иридий', en: 'Iridium' },
    78: { s: 'Pt', ru: 'Платина', en: 'Platinum' },
    79: { s: 'Au', ru: 'Золото', en: 'Gold' },
    80: { s: 'Hg', ru: 'Ртуть', en: 'Mercury' },
    81: { s: 'Tl', ru: 'Таллий', en: 'Thallium' },
    82: { s: 'Pb', ru: 'Свинец', en: 'Lead' },
    83: { s: 'Bi', ru: 'Висмут', en: 'Bismuth' },
    84: { s: 'Po', ru: 'Полоний', en: 'Polonium' },
    85: { s: 'At', ru: 'Астат', en: 'Astatine' },
    86: { s: 'Rn', ru: 'Радон', en: 'Radon' },
    87: { s: 'Fr', ru: 'Франций', en: 'Francium' },
    88: { s: 'Ra', ru: 'Радий', en: 'Radium' },
    89: { s: 'Ac', ru: 'Актиний', en: 'Actinium' },
    90: { s: 'Th', ru: 'Торий', en: 'Thorium' },
    91: { s: 'Pa', ru: 'Протактиний', en: 'Protactinium' },
    92: { s: 'U', ru: 'Уран', en: 'Uranium' },
    93: { s: 'Np', ru: 'Нептуний', en: 'Neptunium' },
    94: { s: 'Pu', ru: 'Плутоний', en: 'Plutonium' },
    95: { s: 'Am', ru: 'Америций', en: 'Americium' },
    96: { s: 'Cm', ru: 'Кюрий', en: 'Curium' },
    97: { s: 'Bk', ru: 'Берклий', en: 'Berkelium' },
    98: { s: 'Cf', ru: 'Калифорний', en: 'Californium' },
    99: { s: 'Es', ru: 'Эйнштейний', en: 'Einsteinium' },
    100: { s: 'Fm', ru: 'Фермий', en: 'Fermium' },
    101: { s: 'Md', ru: 'Менделевий', en: 'Mendelevium' },
    102: { s: 'No', ru: 'Нобелий', en: 'Nobelium' },
    103: { s: 'Lr', ru: 'Лоуренсий', en: 'Lawrencium' },
    104: { s: 'Rf', ru: 'Резерфордий', en: 'Rutherfordium' },
    105: { s: 'Db', ru: 'Дубний', en: 'Dubnium' },
    106: { s: 'Sg', ru: 'Сиборгий', en: 'Seaborgium' },
    107: { s: 'Bh', ru: 'Борий', en: 'Bohrium' },
    108: { s: 'Hs', ru: 'Хассий', en: 'Hassium' },
    109: { s: 'Mt', ru: 'Мейтнерий', en: 'Meitnerium' },
    110: { s: 'Ds', ru: 'Дармштадтий', en: 'Darmstadtium' },
    111: { s: 'Rg', ru: 'Рентгений', en: 'Roentgenium' },
    112: { s: 'Cn', ru: 'Коперниций', en: 'Copernicium' },
    113: { s: 'Nh', ru: 'Нихоний', en: 'Nihonium' },
    114: { s: 'Fl', ru: 'Флеровий', en: 'Flerovium' },
    115: { s: 'Mc', ru: 'Московий', en: 'Moscovium' },
    116: { s: 'Lv', ru: 'Ливерморий', en: 'Livermorium' },
    117: { s: 'Ts', ru: 'Теннессин', en: 'Tennessine' },
    118: { s: 'Og', ru: 'Оганесон', en: 'Oganesson' },
};

// Map of Proton Count -> Array of Stable Neutron Counts
const STABLE_NEUTRONS: Record<number, number[]> = {
  1: [0, 1], // H
  2: [1, 2], // He
  3: [3, 4], // Li
  4: [5], // Be
  5: [5, 6], // B
  6: [6, 7], // C
  7: [7, 8], // N
  8: [8, 9, 10], // O
  9: [10], // F
  10: [10, 11, 12], // Ne
  11: [12], // Na
  12: [12, 13, 14], // Mg
  13: [14], // Al
  14: [14, 15, 16], // Si
  15: [16], // P
  16: [16, 17, 18, 20], // S
  17: [18, 20], // Cl
  18: [18, 20, 22], // Ar
  19: [20, 22], // K (40 is radioactive)
  20: [20, 22, 23, 24, 26], // Ca (48 is radioactive)
  21: [24], // Sc
  22: [24, 25, 26, 27, 28], // Ti
  23: [28], // V
  24: [26, 28, 29, 30], // Cr
  25: [30], // Mn
  26: [28, 30, 31, 32], // Fe
  27: [32], // Co
  28: [30, 32, 33, 34, 36], // Ni
  29: [34, 36], // Cu
  30: [34, 36, 37, 38, 40], // Zn
  31: [38, 40], // Ga
  32: [38, 40, 41, 42], // Ge
  33: [42], // As
  34: [40, 42, 43, 44, 46], // Se
  35: [44, 46], // Br
  36: [42, 44, 46, 47, 48, 50], // Kr
  37: [48], // Rb
  38: [46, 48, 49, 50], // Sr
  39: [50], // Y
  40: [50, 51, 52, 54], // Zr
  41: [52], // Nb
  42: [50, 52, 53, 54, 55, 56], // Mo
  43: [], // Tc (All radioactive)
  44: [52, 54, 55, 56, 57, 58, 60], // Ru
  45: [58], // Rh
  46: [56, 58, 59, 60, 62, 64], // Pd
  47: [60, 62], // Ag
  48: [58, 60, 62, 63, 64, 66], // Cd
  49: [64], // In
  50: [62, 64, 65, 66, 67, 68, 69, 70, 72, 74], // Sn
  51: [70, 72], // Sb
  52: [68, 70, 71, 72, 73, 74, 76, 78], // Te
  53: [74], // I
  54: [70, 72, 74, 75, 76, 77, 78, 80, 82], // Xe
  55: [78], // Cs
  56: [74, 76, 78, 79, 80, 81, 82], // Ba
  57: [81, 82], // La
  58: [78, 80, 82], // Ce
  59: [82], // Pr
  60: [82, 83, 85, 86, 88, 90], // Nd
  61: [], // Pm (All radioactive)
  62: [82, 86, 87, 88, 90, 92], // Sm
  63: [88, 90], // Eu
  64: [88, 90, 91, 92, 93, 94, 96], // Gd
  65: [94], // Tb
  66: [90, 92, 94, 95, 96, 97, 98], // Dy
  67: [98], // Ho
  68: [94, 96, 98, 99, 100, 102], // Er
  69: [100], // Tm
  70: [98, 100, 101, 102, 103, 104, 106], // Yb
  71: [104], // Lu
  72: [102, 104, 105, 106, 107, 108], // Hf
  73: [107, 108], // Ta
  74: [106, 108, 109, 110, 112], // W
  75: [110], // Re
  76: [108, 110, 111, 112, 113, 114, 116], // Os
  77: [114, 116], // Ir
  78: [114, 116, 117, 118, 120], // Pt
  79: [118], // Au
  80: [116, 118, 119, 120, 121, 122, 124], // Hg
  81: [122, 124], // Tl
  82: [122, 124, 125, 126], // Pb
  83: [126], // Bi
  // 84+ are all radioactive (stable array empty/undefined)
};

interface Particle {
    x: number;
    y: number;
    z: number;
    type: 'proton' | 'neutron';
    id: number;
    vx: number;
    vy: number;
    vz: number;
}

export class AtomApp {
    root: HTMLElement;
    protonCount: number;
    neutronCount: number;
    selectedParticle: 'proton' | 'neutron';
    particles: Particle[];
    isStable: boolean;
    requestRef: number;
    canvas: HTMLCanvasElement | null;
    ctx: CanvasRenderingContext2D | null;

    constructor(root: HTMLElement) {
        this.root = root;
        // State
        this.protonCount = 9;
        this.neutronCount = 10;
        this.selectedParticle = 'neutron';
        this.particles = [];
        this.isStable = true;
        this.requestRef = 0;
        this.canvas = null;
        this.ctx = null;
        
        this.init();
    }

    init() {
        this.renderDOM();
        this.setupCanvas();
        this.bindEvents();
        this.updateData(); // Initialize data
        this.animate();
        
        window.addEventListener('resize', this.handleResize.bind(this));
    }

    renderDOM() {
        this.root.innerHTML = `
            <!-- Background Radial Gradient -->
            <div class="absolute inset-0 bg-radial pointer-events-none"></div>
            
            <!-- Decorative Tech Lines -->
            <div class="tech-lines pointer-events-none">
                 <div class="circle-1"></div>
                 <div class="circle-2"></div>
                 <div class="crosshair-v"></div>
                 <div class="crosshair-h"></div>
            </div>

            <!-- UI Layer -->
            <div class="absolute inset-0 flex flex-col justify-between p-6 pointer-events-none" style="z-index: 10;">
                
                <!-- Header -->
                <div class="flex flex-col items-center pt-4 pointer-events-auto transition-all">
                    <div id="status-badge" class="header-badge backdrop-blur">
                        <span id="status-dot" class="status-dot"></span>
                        <span id="status-text"></span>
                    </div>
                    
                    <div id="isotope-mass-symbol" class="subtitle font-bold mb-1"></div>
                    <h1 id="isotope-name-ru" class="title-main uppercase"></h1>
                    <div id="isotope-name-en" class="subtitle uppercase mt-2"></div>
                </div>

                <!-- Middle Section: Stats & Navigation -->
                <div class="flex justify-between items-center w-full max-w-4xl mx-auto relative pointer-events-auto">
                    
                    <!-- Left: Back Button (Mock) -->
                    <div class="cursor-pointer flex flex-col items-center gap-2 group">
                        <div class="back-btn backdrop-blur">
                            <svg fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" d="M10 19l-7-7m0 0l7-7m-7 7h18" />
                            </svg>
                        </div>
                        <div class="text-center" style="opacity: 0.5;">
                            <div class="font-bold" style="font-size: 0.75rem;">Назад</div>
                        </div>
                    </div>

                    <!-- Right: Stats -->
                    <div class="flex flex-col gap-6">
                         <!-- Protons -->
                         <div id="btn-proton" class="stat-box">
                            <div class="stat-value">
                                <span class="chevron">❬</span>
                                <span id="proton-val"></span>
                                <span class="chevron">❭</span>
                            </div>
                            <div class="label-box" style="border-color: #ef4444;">
                                <div style="font-size: 0.875rem; font-weight: bold; color: #fecaca;">протоны</div>
                                <div style="font-size: 0.6rem; color: #fca5a5; opacity: 0.6; text-transform: uppercase;">Protons</div>
                            </div>
                         </div>
                         
                         <!-- Neutrons -->
                         <div id="btn-neutron" class="stat-box">
                            <div class="stat-value">
                                <span class="chevron">❬</span>
                                <span id="neutron-val"></span>
                                <span class="chevron">❭</span>
                            </div>
                            <div class="label-box" style="border-color: #d1d5db;">
                                <div style="font-size: 0.875rem; font-weight: bold; color: #e5e7eb;">нейтроны</div>
                                <div style="font-size: 0.6rem; color: #9ca3af; opacity: 0.6; text-transform: uppercase;">Neutrons</div>
                            </div>
                         </div>
                    </div>
                </div>

                <!-- Footer: Interactive Controls -->
                <div class="flex justify-center items-center gap-12 pb-8 pointer-events-auto">
                     <!-- Remove -->
                     <button id="btn-remove" class="control-btn group">
                         <div id="circle-remove" class="circle-btn backdrop-blur">&minus;</div>
                         <div class="flex flex-col items-center">
                            <div class="btn-label-box" id="label-remove">Убрать частицу</div>
                            <div class="subtitle" style="font-size: 9px; margin-top: 4px;">REMOVE PARTICLE</div>
                         </div>
                     </button>

                     <!-- Center Indicator -->
                     <div id="indicator-center" class="indicator-center backdrop-blur">
                        N
                     </div>

                     <!-- Add -->
                     <button id="btn-add" class="control-btn group">
                         <div id="circle-add" class="circle-btn backdrop-blur">+</div>
                         <div class="flex flex-col items-center">
                            <div class="btn-label-box" id="label-add">Добавить частицу</div>
                            <div class="subtitle" style="font-size: 9px; margin-top: 4px;">ADD PARTICLE</div>
                         </div>
                     </button>
                </div>
            </div>
            
            <canvas id="atom-canvas" class="absolute inset-0 pointer-events-none"></canvas>
        `;
    }

    setupCanvas() {
        this.canvas = document.getElementById('atom-canvas') as HTMLCanvasElement;
        if (this.canvas) {
            this.ctx = this.canvas.getContext('2d');
        }
        this.handleResize();
    }

    handleResize() {
        if (this.canvas) {
            this.canvas.width = window.innerWidth;
            this.canvas.height = window.innerHeight;
        }
    }

    bindEvents() {
        document.getElementById('btn-proton')?.addEventListener('click', () => this.setSelection('proton'));
        document.getElementById('btn-neutron')?.addEventListener('click', () => this.setSelection('neutron'));
        
        document.getElementById('btn-add')?.addEventListener('click', () => this.addParticle());
        document.getElementById('btn-remove')?.addEventListener('click', () => this.removeParticle());
    }

    setSelection(type: 'proton' | 'neutron') {
        this.selectedParticle = type;
        this.updateUI();
    }

    addParticle() {
        if (this.selectedParticle === 'proton') this.protonCount++;
        else this.neutronCount++;
        this.updateData();
    }

    removeParticle() {
        if (this.selectedParticle === 'proton') this.protonCount = Math.max(1, this.protonCount - 1);
        else this.neutronCount = Math.max(0, this.neutronCount - 1);
        this.updateData();
    }

    updateData() {
        this.updateParticleSimulation();
        this.updateUI();
    }

    updateUI() {
        // Calculations
        const massNumber = this.protonCount + this.neutronCount;
        const element = ELEMENTS[this.protonCount];
        
        // --- 1. Isotope Info ---
        let isotopeRu = element ? `${element.ru}-${massNumber}` : `Элемент-${this.protonCount}`;
        let isotopeEn = element ? `${element.en}-${massNumber}` : `Element-${this.protonCount}`;
        const symbol = element ? element.s : '?';

        // Special Hydrogen cases
        if (this.protonCount === 1) {
            if (this.neutronCount === 0) { isotopeRu = 'Протий'; isotopeEn = 'Protium'; }
            else if (this.neutronCount === 1) { isotopeRu = 'Дейтерий'; isotopeEn = 'Deuterium'; }
            else if (this.neutronCount === 2) { isotopeRu = 'Тритий'; isotopeEn = 'Tritium'; }
        }

        // Stability
        const stableNeutrons = STABLE_NEUTRONS[this.protonCount];
        this.isStable = stableNeutrons ? stableNeutrons.includes(this.neutronCount) : false;

        // --- 2. Update Text Elements ---
        const massSymbol = document.getElementById('isotope-mass-symbol');
        if (massSymbol) massSymbol.textContent = `${massNumber} ${symbol}`;
        
        const nameRu = document.getElementById('isotope-name-ru');
        if (nameRu) nameRu.textContent = isotopeRu;
        
        const nameEn = document.getElementById('isotope-name-en');
        if (nameEn) nameEn.textContent = isotopeEn;
        
        const protonVal = document.getElementById('proton-val');
        if (protonVal) protonVal.textContent = this.protonCount.toString();
        
        const neutronVal = document.getElementById('neutron-val');
        if (neutronVal) neutronVal.textContent = this.neutronCount.toString();
        
        // --- 3. Update Visual States ---
        
        // Status Badge
        const badge = document.getElementById('status-badge');
        const dot = document.getElementById('status-dot');
        const statusText = document.getElementById('status-text');
        
        if (badge && dot && statusText) {
            if (this.isStable) {
                badge.style.borderColor = 'rgba(34, 197, 94, 0.3)';
                badge.style.backgroundColor = 'rgba(20, 83, 45, 0.1)';
                badge.style.color = '#4ade80';
                dot.style.backgroundColor = '#22c55e';
                dot.classList.remove('animate-pulse');
                statusText.textContent = 'СТАБИЛЬНЫЙ / STABLE';
            } else {
                badge.style.borderColor = 'rgba(249, 115, 22, 0.3)';
                badge.style.backgroundColor = 'rgba(124, 45, 18, 0.1)';
                badge.style.color = '#fb923c';
                dot.style.backgroundColor = '#f97316';
                dot.classList.add('animate-pulse');
                statusText.textContent = 'РАДИОАКТИВНЫЙ / RADIOACTIVE';
            }
        }

        // Selection Highlighting
        const protonBtn = document.getElementById('btn-proton');
        const neutronBtn = document.getElementById('btn-neutron');
        const removeBtn = document.getElementById('circle-remove');
        const addBtn = document.getElementById('circle-add');
        const centerInd = document.getElementById('indicator-center');
        
        if (protonBtn && neutronBtn && removeBtn && addBtn && centerInd) {
            // Reset classes
            protonBtn.classList.remove('selected-proton');
            neutronBtn.classList.remove('selected-neutron');
            
            // Define colors
            const redColor = '#ef4444';
            const grayColor = '#9ca3af';
            const activeColor = this.selectedParticle === 'proton' ? redColor : grayColor;
            const activeClass = this.selectedParticle === 'proton' ? 'selected-proton' : 'selected-neutron';
            
            // Apply Selection
            if (this.selectedParticle === 'proton') protonBtn.classList.add(activeClass);
            else neutronBtn.classList.add(activeClass);
            
            // Update Footer Controls Colors
            const btnBg = this.selectedParticle === 'proton' ? 'rgba(127, 29, 29, 0.2)' : 'rgba(31, 41, 55, 0.4)';
            
            [addBtn, removeBtn].forEach(btn => {
                btn.style.borderColor = this.selectedParticle === 'proton' ? '#ef4444' : '#6b7280';
                btn.style.color = this.selectedParticle === 'proton' ? '#ef4444' : '#9ca3af';
                btn.style.backgroundColor = btnBg;
            });

            centerInd.textContent = this.selectedParticle === 'proton' ? 'P' : 'N';
            centerInd.style.borderColor = this.selectedParticle === 'proton' ? 'rgba(239, 68, 68, 0.2)' : 'rgba(59, 130, 246, 0.2)';
            centerInd.style.color = this.selectedParticle === 'proton' ? 'rgba(239, 68, 68, 0.5)' : 'rgba(59, 130, 246, 0.5)';
        }
    }

    // --- Physics & Simulation Logic ---

    createParticle(type: 'proton' | 'neutron', mode: 'incoming' | 'initial'): Particle {
        let x, y, z, vx, vy, vz;

        if (mode === 'incoming') {
            const spawnDist = 450; 
            const theta = Math.random() * Math.PI * 2;
            const phi = Math.acos((Math.random() * 2) - 1);
            
            x = spawnDist * Math.sin(phi) * Math.cos(theta);
            y = spawnDist * Math.sin(phi) * Math.sin(theta);
            z = spawnDist * Math.cos(phi);

            const targetX = (Math.random() - 0.5) * 40;
            const targetY = (Math.random() - 0.5) * 40;
            const targetZ = (Math.random() - 0.5) * 40;

            const speed = 6 + Math.random() * 4;
            const dx = targetX - x;
            const dy = targetY - y;
            const dz = targetZ - z;
            const dist = Math.sqrt(dx*dx + dy*dy + dz*dz);

            vx = (dx / dist) * speed;
            vy = (dy / dist) * speed;
            vz = (dz / dist) * speed;
        } else {
            x = (Math.random() - 0.5) * 100;
            y = (Math.random() - 0.5) * 100;
            z = (Math.random() - 0.5) * 100;
            
            vx = (Math.random() - 0.5) * 0.2;
            vy = (Math.random() - 0.5) * 0.2;
            vz = (Math.random() - 0.5) * 0.2;
        }

        return { x, y, z, type, id: Math.random(), vx, vy, vz };
    }

    updateParticleSimulation() {
        const isInitialLoad = this.particles.length === 0;
        let newParticles = [...this.particles];

        // Manage Protons
        const currentProtons = newParticles.filter(p => p.type === 'proton');
        if (currentProtons.length < this.protonCount) {
            for (let i = currentProtons.length; i < this.protonCount; i++) {
                newParticles.push(this.createParticle('proton', isInitialLoad ? 'initial' : 'incoming'));
            }
        } else if (currentProtons.length > this.protonCount) {
            const toRemove = currentProtons.length - this.protonCount;
            let removedCount = 0;
            // Remove from the end (newest)
            for (let i = newParticles.length - 1; i >= 0; i--) {
                if (newParticles[i].type === 'proton' && removedCount < toRemove) {
                    newParticles.splice(i, 1);
                    removedCount++;
                }
            }
        }

        // Manage Neutrons
        const currentNeutrons = newParticles.filter(p => p.type === 'neutron');
        if (currentNeutrons.length < this.neutronCount) {
            for (let i = currentNeutrons.length; i < this.neutronCount; i++) {
                newParticles.push(this.createParticle('neutron', isInitialLoad ? 'initial' : 'incoming'));
            }
        } else if (currentNeutrons.length > this.neutronCount) {
            const toRemove = currentNeutrons.length - this.neutronCount;
            let removedCount = 0;
            for (let i = newParticles.length - 1; i >= 0; i--) {
                if (newParticles[i].type === 'neutron' && removedCount < toRemove) {
                    newParticles.splice(i, 1);
                    removedCount++;
                }
            }
        }

        this.particles = newParticles;
    }

    animate() {
        if (!this.ctx || !this.canvas) return;
        this.ctx.clearRect(0, 0, this.canvas.width, this.canvas.height);

        const VISUAL_SCALE_REF = 24;
        const PHYSICS_RADIUS = 18;
        const COLLISION_DIST = PHYSICS_RADIUS * 2;
        
        const ATTRACTION = 0.005;
        const DAMPING = 0.98;
        const RESTITUTION = 0.5;
        const JITTER = this.isStable ? 0.15 : 2.5;

        // 1. Integration
        for (let i = 0; i < this.particles.length; i++) {
            const p = this.particles[i];
            
            p.vx -= p.x * ATTRACTION;
            p.vy -= p.y * ATTRACTION;
            p.vz -= p.z * ATTRACTION;

            p.vx += (Math.random() - 0.5) * JITTER;
            p.vy += (Math.random() - 0.5) * JITTER;
            p.vz += (Math.random() - 0.5) * JITTER;

            p.vx *= DAMPING;
            p.vy *= DAMPING;
            p.vz *= DAMPING;

            p.x += p.vx;
            p.y += p.vy;
            p.z += p.vz;
        }

        // 2. Constraints
        const ITERATIONS = 6;
        for(let k=0; k<ITERATIONS; k++) {
            for (let i = 0; i < this.particles.length; i++) {
                for (let j = i + 1; j < this.particles.length; j++) {
                    const p1 = this.particles[i];
                    const p2 = this.particles[j];
                    
                    const dx = p1.x - p2.x;
                    const dy = p1.y - p2.y;
                    const dz = p1.z - p2.z;
                    const distSq = dx*dx + dy*dy + dz*dz;
                    
                    if (distSq < COLLISION_DIST * COLLISION_DIST && distSq > 0.001) {
                        const dist = Math.sqrt(distSq);
                        const overlap = COLLISION_DIST - dist;
                        
                        const nx = dx / dist;
                        const ny = dy / dist;
                        const nz = dz / dist;
                        
                        const separation = overlap * 0.5;
                        p1.x += nx * separation;
                        p1.y += ny * separation;
                        p1.z += nz * separation;
                        
                        p2.x -= nx * separation;
                        p2.y -= ny * separation;
                        p2.z -= nz * separation;
                        
                        const dvx = p1.vx - p2.vx;
                        const dvy = p1.vy - p2.vy;
                        const dvz = p1.vz - p2.vz;
                        
                        const velAlongNormal = dvx * nx + dvy * ny + dvz * nz;
                        
                        if (velAlongNormal < 0) {
                            const impulseMag = -(1 + RESTITUTION) * velAlongNormal * 0.5;
                            p1.vx += nx * impulseMag;
                            p1.vy += ny * impulseMag;
                            p1.vz += nz * impulseMag;
                            p2.vx -= nx * impulseMag;
                            p2.vy -= ny * impulseMag;
                            p2.vz -= nz * impulseMag;
                        }
                    }
                }
            }
        }

        // 3. Rendering
        const centerX = this.canvas.width / 2;
        const centerY = this.canvas.height / 2;
        const rotSpeed = 0.002;
        const cos = Math.cos(rotSpeed);
        const sin = Math.sin(rotSpeed);
        
        this.particles.forEach(p => {
            const x = p.x * cos - p.z * sin;
            const z = p.x * sin + p.z * cos;
            p.x = x;
            p.z = z;
        });

        const sorted = [...this.particles].sort((a, b) => a.z - b.z);

        sorted.forEach(p => {
            const perspective = 500;
            const scale = perspective / (perspective + p.z + 300); 
            const x = centerX + p.x * scale;
            const y = centerY + p.y * scale;
            const r = Math.max(1, VISUAL_SCALE_REF * scale);

            const grad = this.ctx!.createRadialGradient(x - r * 0.3, y - r * 0.3, r * 0.1, x, y, r);
            
            if (p.type === 'proton') {
                grad.addColorStop(0, '#ff8a8a');
                grad.addColorStop(0.3, '#d12e2e');
                grad.addColorStop(1, '#4a0505');
            } else {
                grad.addColorStop(0, '#e0e0e0');
                grad.addColorStop(0.3, '#757575');
                grad.addColorStop(1, '#1a1a1a');
            }

            this.ctx!.beginPath();
            this.ctx!.fillStyle = grad;
            this.ctx!.arc(x, y, r, 0, Math.PI * 2);
            this.ctx!.fill();

            this.ctx!.fillStyle = 'rgba(255, 255, 255, 0.2)';
            this.ctx!.beginPath();
            this.ctx!.arc(x - r*0.3, y - r*0.3, r*0.3, 0, Math.PI * 2);
            this.ctx!.fill();
        });

        this.requestRef = requestAnimationFrame(this.animate.bind(this));
    }
}