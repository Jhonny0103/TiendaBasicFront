export class Cliente {
    constructor(
        public idCliente: number,
        public nombre: string,
        public apellido: string,
		public telefono: number,
		public email: string,
		public esActivo: number,
		public fechaCreado: Date
    ){};
};