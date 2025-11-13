const suma = require('../app').calcularSuma;
const showDate = require('../app').showDate;
const getMeteoData = require('../app').getMeteoData;

global.fetch = jest.fn();

test('suma 2 + 2 = 4', () => {
    expect(suma(2, 2)).toBe(4);
});

test('fecha actual no es null', () => {
    console.log = jest.fn();
    showDate();
    expect(console.log).toHaveBeenCalled();
});

describe('getMeteoData', () => {
    beforeEach(() => {
       jest.clearAllMocks();
    });

    it('deberia retornar datos meteo', async () => {
        const mockData = {
            hourly: {
                temperature_2m: [20, 21, 19, 22]
            }
        };

        fetch.mockResolvedValueOnce({
            ok: true,
            json: async () => mockData
        });

        const data = await getMeteoData();

        expect(fetch).toHaveBeenCalledWith("https://api.open-meteo.com/v1/forecast?latitude=4.61&longitude=-74.08&hourly=temperature_2m", {
            method: "GET"
        });
        expect(data).toEqual(mockData);
    });

    it('deberia manejar errores de fetch', async () => {
        const consoleErrorSpy = jest.spyOn(console, 'error').mockImplementation(() => {});
        fetch.mockRejectedValueOnce(new Error('Network error'));

        const data = await getMeteoData();
        expect(consoleErrorSpy).toHaveBeenCalledWith("Error fetching meteo data:", expect.any(Error));
        expect(data).toBeUndefined();
        consoleErrorSpy.mockRestore();
    });
});