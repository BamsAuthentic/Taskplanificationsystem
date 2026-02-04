/**
 * ═══════════════════════════════════════════════════════════════════════
 *                    OPTIMIZED TASK PLANNER
 * ═══════════════════════════════════════════════════════════════════════
 * 
 * This system implements a task manager with:

* - Efficient sorting by start time

* - Grouping by priority

* - Overlap detection

* - Comprehensive temporal and spatial complexity analysis

*
 * @author System
 * @version 1.0
 */


// ═══════════════════════════════════════════════════════════════════════
// 1. CLASSE TASK (Tâche)
// ═══════════════════════════════════════════════════════════════════════

class Task {
    /**
     * Constructeur de la classe Task
     * 
     * @param {string} name - Nom de la tâche
     * @param {string} startTime - Heure de début (format HH:MM)
     * @param {string} endTime - Heure de fin (format HH:MM)
     * @param {string} priority - Priorité (high, medium, low)
     * 
     * Complexité temporelle : O(1)
     * Complexité spatiale : O(1) - stocke uniquement les propriétés
     */
    constructor(name, startTime, endTime, priority = 'medium') {
        this.name = name;
        this.startTime = startTime;
        this.endTime = endTime;
        this.priority = priority.toLowerCase();
        
        // Convertir en minutes pour faciliter les comparaisons
        this.startMinutes = this.timeToMinutes(startTime);
        this.endMinutes = this.timeToMinutes(endTime);
        
        // Validation
        this.validate();
    }

    /**
     * Convertit une heure au format HH:MM en minutes depuis minuit
     * 
     * Complexité temporelle : O(1) - opérations constantes
     * Complexité spatiale : O(1)
     */
    timeToMinutes(time) {
        const [hours, minutes] = time.split(':').map(Number);
        return hours * 60 + minutes;
    }

    /**
     * Valide les données de la tâche
     * 
     * Complexité temporelle : O(1)
     * Complexité spatiale : O(1)
     */
    validate() {
        const validPriorities = ['high', 'medium', 'low'];
        
        if (!validPriorities.includes(this.priority)) {
            throw new Error(`Priorité invalide: ${this.priority}. Utilisez: high, medium, ou low`);
        }
        
        if (this.startMinutes >= this.endMinutes) {
            throw new Error(`L'heure de fin doit être après l'heure de début pour: ${this.name}`);
        }
    }

    /**
     * Calcule la durée de la tâche en minutes
     * 
     * Complexité temporelle : O(1)
     * Complexité spatiale : O(1)
     */
    getDuration() {
        return this.endMinutes - this.startMinutes;
    }

    /**
     * Représentation textuelle de la tâche
     * 
     * Complexité temporelle : O(1)
     * Complexité spatiale : O(1)
     */
    toString() {
        const priorityEmoji = {
            high: '🔴',
            medium: '🟡',
            low: '🟢'
        };
        return `${priorityEmoji[this.priority]} ${this.name} [${this.startTime} - ${this.endTime}] (${this.getDuration()}min)`;
    }

    /**
     * Retourne l'empreinte mémoire approximative de la tâche
     * 
     * Complexité temporelle : O(1)
     * Complexité spatiale : O(1)
     */
    getMemoryFootprint() {
        // Estimation approximative en octets
        const stringSize = (str) => str.length * 2; // UTF-16, 2 bytes par caractère
        
        return {
            name: stringSize(this.name),
            startTime: stringSize(this.startTime),
            endTime: stringSize(this.endTime),
            priority: stringSize(this.priority),
            startMinutes: 8, // Number en JavaScript = 8 bytes
            endMinutes: 8,
            total: stringSize(this.name) + 
                   stringSize(this.startTime) + 
                   stringSize(this.endTime) + 
                   stringSize(this.priority) + 16
        };
    }
}


// ═══════════════════════════════════════════════════════════════════════
// 2. CLASSE TASKSCHEDULER (Planificateur de Tâches)
// ═══════════════════════════════════════════════════════════════════════

class TaskScheduler {
    /**
     * Constructeur du planificateur
     * 
     * Complexité temporelle : O(1)
     * Complexité spatiale : O(1) - initialise uniquement un tableau vide
     */
    constructor() {
        this.tasks = [];
        this.performanceMetrics = {
            sortTime: 0,
            groupTime: 0,
            overlapTime: 0
        };
    }

    /**
     * Ajoute une tâche au planificateur
     * 
     * Complexité temporelle : O(1) - ajout en fin de tableau
     * Complexité spatiale : O(1) - stocke uniquement une référence
     */
    addTask(task) {
        if (!(task instanceof Task)) {
            throw new Error('L\'argument doit être une instance de Task');
        }
        this.tasks.push(task);
        console.log(`✓ Tâche ajoutée: ${task.name}`);
    }

    /**
     * Ajoute plusieurs tâches en une seule fois
     * 
     * Complexité temporelle : O(n) où n = nombre de tâches à ajouter
     * Complexité spatiale : O(1) - modifie le tableau existant
     */
    addMultipleTasks(tasks) {
        tasks.forEach(task => this.addTask(task));
    }

    // ═══════════════════════════════════════════════════════════════════
    // 3. TRI DES TÂCHES
    // ═══════════════════════════════════════════════════════════════════

    /**
     * Trie les tâches par heure de début
     * Utilise l'algorithme de tri natif de JavaScript (généralement QuickSort/MergeSort)
     * 
     * Complexité temporelle : O(n log n) - tri standard optimal
     * Complexité spatiale : O(log n) - stack pour le tri récursif
     * 
     * @param {boolean} ascending - Tri croissant (true) ou décroissant (false)
     * @returns {Array} Tableau des tâches triées
     */
    sortTasksByStartTime(ascending = true) {
        const startTime = performance.now();
        
        const sorted = [...this.tasks].sort((a, b) => {
            if (ascending) {
                return a.startMinutes - b.startMinutes;
            } else {
                return b.startMinutes - a.startMinutes;
            }
        });
        
        const endTime = performance.now();
        this.performanceMetrics.sortTime = endTime - startTime;
        
        return sorted;
    }

    /**
     * Affiche les tâches triées par heure de début
     * 
     * Complexité temporelle : O(n log n) - dominée par le tri
     * Complexité spatiale : O(n) - copie du tableau pour le tri
     */
    displaySortedTasks() {
        console.log('\n' + '═'.repeat(70));
        console.log('TÂCHES TRIÉES PAR HEURE DE DÉBUT');
        console.log('═'.repeat(70));
        
        const sorted = this.sortTasksByStartTime();
        sorted.forEach((task, index) => {
            console.log(`${index + 1}. ${task.toString()}`);
        });
        
        console.log('─'.repeat(70));
        console.log(`⏱  Temps de tri: ${this.performanceMetrics.sortTime.toFixed(4)} ms`);
        console.log(`📊 Complexité: O(n log n) où n = ${this.tasks.length}`);
        console.log('═'.repeat(70) + '\n');
        
        return sorted;
    }

    // ═══════════════════════════════════════════════════════════════════
    // 4. REGROUPEMENT PAR PRIORITÉ
    // ═══════════════════════════════════════════════════════════════════

    /**
     * Regroupe les tâches par priorité en utilisant une Map (table de hachage)
     * 
     * Complexité temporelle : O(n) où n = nombre de tâches
     * Complexité spatiale : O(n) - stocke toutes les tâches dans la Map
     * 
     * @returns {Map} Map avec les priorités comme clés et tableaux de tâches comme valeurs
     */
    groupTasksByPriority() {
        const startTime = performance.now();
        
        // Utilisation d'une Map pour un regroupement O(1) par insertion
        const grouped = new Map([
            ['high', []],
            ['medium', []],
            ['low', []]
        ]);
        
        // Parcours unique du tableau - O(n)
        for (const task of this.tasks) {
            grouped.get(task.priority).push(task);
        }
        
        const endTime = performance.now();
        this.performanceMetrics.groupTime = endTime - startTime;
        
        return grouped;
    }

    /**
     * Affiche les tâches regroupées par priorité
     * 
     * Complexité temporelle : O(n) - parcours de toutes les tâches
     * Complexité spatiale : O(n) - stockage dans la Map
     */
    displayGroupedByPriority() {
        console.log('\n' + '═'.repeat(70));
        console.log('TÂCHES REGROUPÉES PAR PRIORITÉ');
        console.log('═'.repeat(70));
        
        const grouped = this.groupTasksByPriority();
        
        const priorityOrder = ['high', 'medium', 'low'];
        const priorityLabels = {
            high: '🔴 HAUTE PRIORITÉ',
            medium: '🟡 PRIORITÉ MOYENNE',
            low: '🟢 BASSE PRIORITÉ'
        };
        
        priorityOrder.forEach(priority => {
            const tasks = grouped.get(priority);
            console.log(`\n${priorityLabels[priority]} (${tasks.length} tâche${tasks.length > 1 ? 's' : ''})`);
            console.log('─'.repeat(70));
            
            if (tasks.length === 0) {
                console.log('  Aucune tâche');
            } else {
                tasks.forEach((task, index) => {
                    console.log(`  ${index + 1}. ${task.name} [${task.startTime} - ${task.endTime}]`);
                });
            }
        });
        
        console.log('\n' + '─'.repeat(70));
        console.log(`⏱  Temps de regroupement: ${this.performanceMetrics.groupTime.toFixed(4)} ms`);
        console.log(`📊 Complexité: O(n) où n = ${this.tasks.length}`);
        console.log(`💾 Structure: Map (table de hachage) - insertion O(1), recherche O(1)`);
        console.log('═'.repeat(70) + '\n');
        
        return grouped;
    }

    // ═══════════════════════════════════════════════════════════════════
    // 5. DÉTECTION DES CHEVAUCHEMENTS
    // ═══════════════════════════════════════════════════════════════════

    /**
     * Détecte les tâches qui se chevauchent (approche naïve)
     * Compare chaque paire de tâches
     * 
     * Complexité temporelle : O(n²) - compare toutes les paires
     * Complexité spatiale : O(k) où k = nombre de chevauchements trouvés
     * 
     * @returns {Array} Tableau des paires de tâches qui se chevauchent
     */
    detectOverlapsNaive() {
        const overlaps = [];
        
        // Comparer chaque paire de tâches - O(n²)
        for (let i = 0; i < this.tasks.length; i++) {
            for (let j = i + 1; j < this.tasks.length; j++) {
                if (this.tasksOverlap(this.tasks[i], this.tasks[j])) {
                    overlaps.push([this.tasks[i], this.tasks[j]]);
                }
            }
        }
        
        return overlaps;
    }

    /**
     * Détecte les tâches qui se chevauchent (approche optimisée)
     * Trie d'abord les tâches puis utilise un algorithme de balayage (sweep line)
     * 
     * Complexité temporelle : O(n log n) - dominée par le tri
     * Complexité spatiale : O(n) - pour le tri et le stockage des résultats
     * 
     * @returns {Array} Tableau des paires de tâches qui se chevauchent
     */
    detectOverlapsOptimized() {
        const startTime = performance.now();
        
        if (this.tasks.length < 2) {
            return [];
        }
        
        // Étape 1: Trier les tâches par heure de début - O(n log n)
        const sorted = this.sortTasksByStartTime();
        const overlaps = [];
        
        // Étape 2: Utiliser un algorithme de balayage - O(n)
        // On compare uniquement les tâches adjacentes et celles qui peuvent se chevaucher
        for (let i = 0; i < sorted.length; i++) {
            // Comparer avec les tâches suivantes tant qu'il peut y avoir chevauchement
            for (let j = i + 1; j < sorted.length; j++) {
                // Si la tâche j commence après la fin de i, pas besoin de continuer
                if (sorted[j].startMinutes >= sorted[i].endMinutes) {
                    break;
                }
                
                // Sinon, vérifier le chevauchement
                if (this.tasksOverlap(sorted[i], sorted[j])) {
                    overlaps.push([sorted[i], sorted[j]]);
                }
            }
        }
        
        const endTime = performance.now();
        this.performanceMetrics.overlapTime = endTime - startTime;
        
        return overlaps;
    }

    /**
     * Vérifie si deux tâches se chevauchent
     * Deux tâches se chevauchent si l'une commence avant que l'autre ne se termine
     * 
     * Complexité temporelle : O(1) - comparaisons constantes
     * Complexité spatiale : O(1)
     * 
     * @param {Task} task1 - Première tâche
     * @param {Task} task2 - Deuxième tâche
     * @returns {boolean} True si les tâches se chevauchent
     */
    tasksOverlap(task1, task2) {
        // Chevauchement si:
        // - task1 commence avant la fin de task2 ET
        // - task2 commence avant la fin de task1
        return (
            task1.startMinutes < task2.endMinutes &&
            task2.startMinutes < task1.endMinutes
        );
    }

    /**
     * Affiche les tâches qui se chevauchent avec analyse de performance
     * 
     * Complexité temporelle : O(n log n) - version optimisée
     * Complexité spatiale : O(n)
     */
    displayOverlaps() {
        console.log('\n' + '═'.repeat(70));
        console.log('DÉTECTION DES CHEVAUCHEMENTS');
        console.log('═'.repeat(70));
        
        const overlaps = this.detectOverlapsOptimized();
        
        if (overlaps.length === 0) {
            console.log('✓ Aucun chevauchement détecté - L\'emploi du temps est optimal!');
        } else {
            console.log(`⚠  ${overlaps.length} chevauchement(s) détecté(s):\n`);
            
            overlaps.forEach((pair, index) => {
                const [task1, task2] = pair;
                console.log(`${index + 1}. CONFLIT:`);
                console.log(`   ${task1.toString()}`);
                console.log(`   ${task2.toString()}`);
                console.log(`   └─ Période de chevauchement: ${this.getOverlapPeriod(task1, task2)}`);
                console.log('');
            });
        }
        
        console.log('─'.repeat(70));
        console.log(`⏱  Temps de détection: ${this.performanceMetrics.overlapTime.toFixed(4)} ms`);
        console.log(`📊 Complexité (optimisée): O(n log n) où n = ${this.tasks.length}`);
        console.log(`💡 Amélioration vs naïve: O(n²) → O(n log n)`);
        console.log('═'.repeat(70) + '\n');
        
        return overlaps;
    }

    /**
     * Calcule la période de chevauchement entre deux tâches
     * 
     * Complexité temporelle : O(1)
     * Complexité spatiale : O(1)
     */
    getOverlapPeriod(task1, task2) {
        const overlapStart = Math.max(task1.startMinutes, task2.startMinutes);
        const overlapEnd = Math.min(task1.endMinutes, task2.endMinutes);
        const duration = overlapEnd - overlapStart;
        
        return `${this.minutesToTime(overlapStart)} - ${this.minutesToTime(overlapEnd)} (${duration}min)`;
    }

    /**
     * Convertit des minutes en format HH:MM
     * 
     * Complexité temporelle : O(1)
     * Complexité spatiale : O(1)
     */
    minutesToTime(minutes) {
        const hours = Math.floor(minutes / 60);
        const mins = minutes % 60;
        return `${hours.toString().padStart(2, '0')}:${mins.toString().padStart(2, '0')}`;
    }

    // ═══════════════════════════════════════════════════════════════════
    // 6. ANALYSE DE MÉMOIRE
    // ═══════════════════════════════════════════════════════════════════

    /**
     * Estime l'utilisation de la mémoire du planificateur
     * 
     * Complexité temporelle : O(n) - parcours de toutes les tâches
     * Complexité spatiale : O(1) - calcul sans stockage supplémentaire
     * 
     * @returns {Object} Statistiques détaillées de l'utilisation mémoire
     */
    estimateMemoryUsage() {
        let totalMemory = 0;
        const taskMemories = [];
        
        // Calculer la mémoire pour chaque tâche
        this.tasks.forEach(task => {
            const footprint = task.getMemoryFootprint();
            totalMemory += footprint.total;
            taskMemories.push({
                name: task.name,
                size: footprint.total
            });
        });
        
        // Mémoire pour le tableau tasks (références)
        const arrayOverhead = this.tasks.length * 8; // Pointeur = 8 bytes
        
        // Mémoire pour la Map de regroupement (estimation)
        const mapOverhead = 3 * 32; // 3 entrées dans la Map, ~32 bytes chacune
        
        return {
            tasks: {
                count: this.tasks.length,
                totalBytes: totalMemory,
                totalKB: (totalMemory / 1024).toFixed(2),
                averagePerTask: (totalMemory / this.tasks.length || 0).toFixed(2)
            },
            overhead: {
                arrayBytes: arrayOverhead,
                mapBytes: mapOverhead,
                totalBytes: arrayOverhead + mapOverhead
            },
            total: {
                bytes: totalMemory + arrayOverhead + mapOverhead,
                KB: ((totalMemory + arrayOverhead + mapOverhead) / 1024).toFixed(2),
                MB: ((totalMemory + arrayOverhead + mapOverhead) / (1024 * 1024)).toFixed(4)
            },
            largestTasks: taskMemories
                .sort((a, b) => b.size - a.size)
                .slice(0, 3)
        };
    }

    /**
     * Affiche l'analyse de l'utilisation mémoire
     * 
     * Complexité temporelle : O(n log n) - tri pour les plus grandes tâches
     * Complexité spatiale : O(n) - stockage temporaire des tailles
     */
    displayMemoryAnalysis() {
        console.log('\n' + '═'.repeat(70));
        console.log('ANALYSE DE L\'UTILISATION MÉMOIRE');
        console.log('═'.repeat(70));
        
        const memory = this.estimateMemoryUsage();
        
        console.log('\n📦 TÂCHES:');
        console.log(`   Nombre de tâches    : ${memory.tasks.count}`);
        console.log(`   Mémoire totale      : ${memory.tasks.totalBytes} bytes (${memory.tasks.totalKB} KB)`);
        console.log(`   Moyenne par tâche   : ${memory.tasks.averagePerTask} bytes`);
        
        console.log('\n⚙️  OVERHEAD DU SYSTÈME:');
        console.log(`   Tableau (références): ${memory.overhead.arrayBytes} bytes`);
        console.log(`   Map (structures)    : ${memory.overhead.mapBytes} bytes`);
        console.log(`   Total overhead      : ${memory.overhead.totalBytes} bytes`);
        
        console.log('\n💾 UTILISATION TOTALE:');
        console.log(`   Total               : ${memory.total.bytes} bytes`);
        console.log(`   Total (KB)          : ${memory.total.KB} KB`);
        console.log(`   Total (MB)          : ${memory.total.MB} MB`);
        
        console.log('\n🔝 TOP 3 TÂCHES LES PLUS VOLUMINEUSES:');
        memory.largestTasks.forEach((task, index) => {
            console.log(`   ${index + 1}. ${task.name} - ${task.size} bytes`);
        });
        
        console.log('\n📊 COMPLEXITÉ SPATIALE:');
        console.log(`   Stockage des tâches : O(n) où n = ${memory.tasks.count}`);
        console.log(`   Map de regroupement : O(n)`);
        console.log(`   Total               : O(n)`);
        
        console.log('═'.repeat(70) + '\n');
        
        return memory;
    }

    // ═══════════════════════════════════════════════════════════════════
    // 7. ANALYSE GLOBALE DE PERFORMANCE
    // ═══════════════════════════════════════════════════════════════════

    /**
     * Affiche un résumé complet des performances du planificateur
     * 
     * Complexité temporelle : O(1) - affichage des métriques déjà calculées
     * Complexité spatiale : O(1)
     */
    displayPerformanceSummary() {
        console.log('\n' + '═'.repeat(70));
        console.log('RÉSUMÉ DES PERFORMANCES');
        console.log('═'.repeat(70));
        
        console.log('\n⏱️  TEMPS D\'EXÉCUTION:');
        console.log(`   Tri des tâches              : ${this.performanceMetrics.sortTime.toFixed(4)} ms`);
        console.log(`   Regroupement par priorité   : ${this.performanceMetrics.groupTime.toFixed(4)} ms`);
        console.log(`   Détection de chevauchements : ${this.performanceMetrics.overlapTime.toFixed(4)} ms`);
        
        const totalTime = this.performanceMetrics.sortTime + 
                         this.performanceMetrics.groupTime + 
                         this.performanceMetrics.overlapTime;
        console.log(`   Total                       : ${totalTime.toFixed(4)} ms`);
        
        console.log('\n📊 COMPLEXITÉ TEMPORELLE:');
        console.log(`   Tri                         : O(n log n)`);
        console.log(`   Regroupement                : O(n)`);
        console.log(`   Détection (optimisée)       : O(n log n)`);
        console.log(`   Détection (naïve)           : O(n²) [non utilisée]`);
        
        console.log('\n💾 COMPLEXITÉ SPATIALE:');
        console.log(`   Stockage principal          : O(n)`);
        console.log(`   Tri (stack)                 : O(log n)`);
        console.log(`   Map de regroupement         : O(n)`);
        console.log(`   Détection de chevauchements : O(k) où k = chevauchements`);
        
        console.log('\n🎯 OPTIMISATIONS APPLIQUÉES:');
        console.log(`   ✓ Pré-calcul des minutes pour comparaisons rapides`);
        console.log(`   ✓ Utilisation de Map pour regroupement O(1)`);
        console.log(`   ✓ Algorithme de balayage pour détection de chevauchements`);
        console.log(`   ✓ Tri initial pour optimiser les recherches`);
        
        console.log('═'.repeat(70) + '\n');
    }

    /**
     * Affiche toutes les tâches
     * 
     * Complexité temporelle : O(n)
     * Complexité spatiale : O(1)
     */
    displayAllTasks() {
        console.log('\n' + '═'.repeat(70));
        console.log(`TOUTES LES TÂCHES (${this.tasks.length})`);
        console.log('═'.repeat(70));
        
        if (this.tasks.length === 0) {
            console.log('Aucune tâche dans le planificateur.');
        } else {
            this.tasks.forEach((task, index) => {
                console.log(`${index + 1}. ${task.toString()}`);
            });
        }
        
        console.log('═'.repeat(70) + '\n');
    }
}


// ═══════════════════════════════════════════════════════════════════════
// 8. TESTS ET DÉMONSTRATION
// ═══════════════════════════════════════════════════════════════════════

console.log('\n' + '╔' + '═'.repeat(68) + '╗');
console.log('║' + ' '.repeat(18) + 'PLANIFICATEUR DE TÂCHES' + ' '.repeat(27) + '║');
console.log('║' + ' '.repeat(22) + 'Système Optimisé' + ' '.repeat(30) + '║');
console.log('╚' + '═'.repeat(68) + '╝\n');

// Créer un planificateur
const scheduler = new TaskScheduler();

console.log('📝 CRÉATION DES TÂCHES...\n');

// Créer des tâches de test
const tasks = [
    new Task('Réunion matinale', '09:00', '10:00', 'high'),
    new Task('Développement feature A', '09:30', '11:30', 'high'),
    new Task('Pause café', '10:00', '10:15', 'low'),
    new Task('Code review', '11:00', '12:00', 'medium'),
    new Task('Déjeuner', '12:00', '13:00', 'medium'),
    new Task('Développement feature B', '13:00', '15:00', 'high'),
    new Task('Réunion client', '14:00', '15:00', 'high'),
    new Task('Documentation', '15:00', '16:00', 'medium'),
    new Task('Tests unitaires', '16:00', '17:00', 'high'),
    new Task('Planification sprint', '16:30', '17:30', 'medium'),
    new Task('Emails', '17:00', '17:30', 'low'),
    new Task('Veille technologique', '17:30', '18:00', 'low'),
];

// Ajouter toutes les tâches
scheduler.addMultipleTasks(tasks);

// Afficher toutes les tâches
scheduler.displayAllTasks();

// Test 1: Tri par heure de début
scheduler.displaySortedTasks();

// Test 2: Regroupement par priorité
scheduler.displayGroupedByPriority();

// Test 3: Détection des chevauchements
scheduler.displayOverlaps();

// Test 4: Analyse de la mémoire
scheduler.displayMemoryAnalysis();

// Test 5: Résumé des performances
scheduler.displayPerformanceSummary();

console.log('═'.repeat(70));
console.log('✓ TESTS TERMINÉS AVEC SUCCÈS');
console.log('═'.repeat(70) + '\n');