export default class TimersScoreManager {
    /**
	 * Constructor de TimersScoreManager
	 * 
	 * @param {array} objetivo - tiempo objetivo de cada nivel hasta que empiece a penalizar puntos
	 * @param {array} estrellas - requisitos de puntos para conseguir 1, 2 o 3 estrellas en cada nivel
	 * 
	 * @param {array} enemyscoremultiplier  //multiplicador de puntos conseguidos por 
     *                                      //vencer a la cantidad máxima de enemigos en cada nivel
     * @param {array} mejortiempo - puntos del mejor tiempo en cada nivel
	 * @param {array} mejorpuntos - puntos de la mejor puntuación en cada nivel

	 *      * 
	 */


    constructor(scene) {
        this.objetivo = [15, 20, 25, 30, 15, 105, 105, 135, 120, 150, 180, 180, 180, 225, 180];
        this.estrellas = [ [500, 750, 1150], [500, 1000, 1250], [750, 1500, 2500],
        [750, 1750, 2650], [750, 1000, 1250], [1000, 2000, 3000],
        [1250, 2750, 3250], [1250, 2750, 3500], [1250, 3000, 4000],
        [1500, 3000, 4250], [1500, 2500, 3500], [1750, 3000, 3750],
        [1250, 2500, 3500], [1500, 2750, 3750], [2000, 3000, 4250],
        ];
        this.enemyscoremultiplier = [0, 0, 500, 500, 0, 750, 750, 750, 750, 750, 1000, 1000, 1000, 1000, 1500]
        this.mejortiempo = [0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0];
        this.mejorpuntos = [0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0];
    }   
}