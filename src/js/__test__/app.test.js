import ErrorRepository from '../app.js';

describe('ErrorRepository', () => {
    let errorRepository;
    beforeEach(() => {
       errorRepository = new ErrorRepository();
       errorRepository.searchError(1, "One");
    });

    test('should a number', () => {
        expect(() => {errorRepository.searchError("один", "One")}).toThrow("The key must be a number");
    });

    test('translate should return the error text by code', () => {
        expect(errorRepository.translate(1)).toBe("One");
    });

    test('translate return an "Unknown error" if there is no code', () => {
        expect(
            errorRepository.translate(2)
        ).toBe('Unknown error');
    })
})