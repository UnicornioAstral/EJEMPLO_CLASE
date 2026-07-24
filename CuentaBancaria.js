class CuentaBancaria {

    #numeroCuenta;
    #titularcuenta;
    #saldo;
    #fechaApertura;

    constructor(numeroCuenta, titularcuenta, saldo, fechaApertura) {
        this.#numeroCuenta = numeroCuenta;
        this.#titularcuenta = titularcuenta;
        this.#saldo = saldo;
        this.#fechaApertura = fechaApertura;
    }
    
    setNumeroCuenta(numeroCuenta) {
        this.#numeroCuenta = numeroCuenta;
    }

    getNumeroCuenta() {
        return this.#numeroCuenta;


    setTitularCuenta(titularcuenta) {
        this.#titularcuenta = titularcuenta;
    }


    getTitularCuenta() {
        return this.#titularcuenta;
    }


    setSaldo(saldo) {
        this.#saldo = saldo;
    }


    getSaldo() {
        return this.#saldo;
    }


    setFechaApertura(fechaApertura) {
        this.#fechaApertura = fechaApertura;
    }

    getFechaApertura() {
        return this.#fechaApertura;
    }

    GPUShaderModule.export = CuentaBancaria;