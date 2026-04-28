const dados = [
    {
        temp: '25.1',
        umid: '60.48291',
        press: '930.2',
    },
    {
        temp: '26.482',
        umid: '58.1',
        press: '931.482901',
    },
    {
        temp: '24.999991',
        umid: '62.44',
        press: '929.0001',
    },
    {
        temp: '27.5555',
        umid: '55.009',
        press: '932.9',
    },
    {
        temp: '23.000001',
        umid: '65.77881',
        press: '928.123456',
    },
    {
        temp: '28.81',
        umid: '54.2',
        press: '933.88888',
    },
    {
        temp: '29.349182',
        umid: '52.0002',
        press: '934.7',
    },
    {
        temp: '22.7',
        umid: '68.999999',
        press: '927.45',
    },
    {
        temp: '30.314159',
        umid: '50.7',
        press: '935.2718',
    },
    {
        temp: '21.4444',
        umid: '70.808',
        press: '926.010101',
    },
    {
        temp: '25.876543',
        umid: '61.2',
        press: '930.888',
    },
    {
        temp: '26.001',
        umid: '59.99991',
        press: '931.75',
    },
    {
        temp: '24.123123',
        umid: '63.5',
        press: '929.314',
    },
    {
        temp: '27.00002',
        umid: '56.777',
        press: '932.42',
    },
    {
        temp: '23.75',
        umid: '66.131313',
        press: '928.919191',
    },
    {
        temp: '28.876',
        umid: '53.8',
        press: '933.777777',
    },
    {
        temp: '29.0012',
        umid: '51.42',
        press: '934.0',
    },
    {
        temp: '22.989898',
        umid: '67.6',
        press: '927.100001',
    },
    {
        temp: '30.45',
        umid: '49.333',
        press: '935.654321',
    },
    {
        temp: '20.80808',
        umid: '72.1',
        press: '925.777',
    },
    {
        temp: '31.6666',
        umid: '48.9191',
        press: '936.42',
    },
    {
        temp: '19.1',
        umid: '74.282828',
        press: '924.818181',
    },
    {
        temp: '32.555555',
        umid: '46.0',
        press: '937.9999',
    },
    {
        temp: '18.7777',
        umid: '76.456',
        press: '923.22222',
    },
    {
        temp: '33.42',
        umid: '45.919191',
        press: '938.1',
    },
    {
        temp: '17.654321',
        umid: '78.765432',
        press: '922.314159',
    },
    {
        temp: '34.999',
        umid: '44.8',
        press: '939.271828',
    },
    {
        temp: '16.002',
        umid: '80.80808',
        press: '921.141414',
    },
    {
        temp: '35.87654',
        umid: '42.424242',
        press: '940.777',
    },
    {
        temp: '15.0001',
        umid: '82.919',
        press: '920.999999',
    },
    {
        temp: '36.13579',
        umid: '40.2468',
        press: '941.8642',
    },
    {
        temp: '14.999999',
        umid: '84.00001',
        press: '919.55555',
    },
    {
        temp: '37.333333',
        umid: '39.1',
        press: '942.10101',
    },
    {
        temp: '13.271828',
        umid: '86.7777',
        press: '918.7654',
    },
    {
        temp: '38.2468',
        umid: '38.13579',
        press: '943.999',
    },
    {
        temp: '12.555',
        umid: '88.314159',
        press: '917.123123',
    },
    {
        temp: '39.919191',
        umid: '36.42',
        press: '944.88888',
    },
    {
        temp: '11.00002',
        umid: '90.2468',
        press: '916.777777',
    },
    {
        temp: '40.123456',
        umid: '35.654321',
        press: '945.424242',
    },
    {
        temp: '10.80808',
        umid: '92.9999',
        press: '915.000001',
    },
    {
        temp: '41.918273',
        umid: '33.1827',
        press: '946.827364',
    },
    {
        temp: '9.000321',
        umid: '94.7777',
        press: '914.123456',
    },
    {
        temp: '42.135791',
        umid: '32.444444',
        press: '947.918273',
    },
    {
        temp: '8.765432',
        umid: '95.001',
        press: '913.5555',
    },
    {
        temp: '43.271828',
        umid: '31.999999',
        press: '948.42',
    },
    {
        temp: '7.80808',
        umid: '96.313131',
        press: '912.80808',
    },
    {
        temp: '44.999991',
        umid: '30.2468',
        press: '949.654321',
    },
    {
        temp: '6.123456',
        umid: '97.8888',
        press: '911.111111',
    },
    {
        temp: '45.314159',
        umid: '29.75',
        press: '950.777777',
    },
    {
        temp: '5.271828',
        umid: '98.919191',
        press: '910.2222',
    },
    {
        temp: '46.888888',
        umid: '28.0002',
        press: '951.000001',
    },
    {
        temp: '4.999999',
        umid: '99.456789',
        press: '909.876543',
    },
    {
        temp: '47.10101',
        umid: '27.654321',
        press: '952.13579',
    },
    {
        temp: '3.314159',
        umid: '100.0',
        press: '908.2468',
    },
    {
        temp: '48.246813',
        umid: '26.818181',
        press: '953.424242',
    },
    {
        temp: '2.000001',
        umid: '101.9191',
        press: '907.999999',
    },
    {
        temp: '49.777777',
        umid: '25.13579',
        press: '954.10101',
    },
    {
        temp: '1.8642',
        umid: '102.22222',
        press: '906.55555',
    },
    {
        temp: '50.919191',
        umid: '24.80808',
        press: '955.271828',
    },
    {
        temp: '0.123123',
        umid: '103.87654',
        press: '905.141414',
    },
    {
        temp: '51.5555',
        umid: '23.333333',
        press: '956.9999',
    },
    {
        temp: '-1.271828',
        umid: '104.75',
        press: '904.4242',
    },
    {
        temp: '52.654321',
        umid: '22.10101',
        press: '957.80808',
    },
    {
        temp: '-2.999999',
        umid: '105.55555',
        press: '903.777777',
    },
    {
        temp: '53.2468',
        umid: '21.246813',
        press: '958.0002',
    },
    {
        temp: '-3.314159',
        umid: '106.8642',
        press: '902.135791',
    },
    {
        temp: '54.13579',
        umid: '20.919191',
        press: '959.2468',
    },
    {
        temp: '-4.80808',
        umid: '107.999999',
        press: '901.654321',
    },
    {
        temp: '55.876543',
        umid: '19.000001',
        press: '960.918273',
    },
    {
        temp: '-5.5555',
        umid: '108.80808',
        press: '900.271828',
    },
    {
        temp: '56.424242',
        umid: '18.456789',
        press: '961.7777',
    },
    {
        temp: '-6.13579',
        umid: '109.314159',
        press: '899.000001',
    },
    {
        temp: '57.00002',
        umid: '17.2468',
        press: '962.10101',
    },
    {
        temp: '-7.919191',
        umid: '110.424242',
        press: '898.80808',
    },
    {
        temp: '58.765432',
        umid: '16.9999',
        press: '963.333333',
    },
    {
        temp: '-8.246813',
        umid: '111.876543',
        press: '897.2468',
    },
    {
        temp: '59.141414',
        umid: '15.8642',
        press: '964.654321',
    },
    {
        temp: '-9.555555',
        umid: '112.10101',
        press: '896.777777',
    },
    {
        temp: '60.314159',
        umid: '14.271828',
        press: '965.919191',
    },
    {
        temp: '-10.00001',
        umid: '113.5555',
        press: '895.123456',
    },
    {
        temp: 'NaN',
        umid: '62.9182',
        press: '930.1234',
    },
    {
        temp: '26.555',
        umid: 'NaN',
        press: '931.888',
    },
    {
        temp: '24.919191',
        umid: '58.42',
        press: 'NaN',
    },
    {
        temp: 'NaN',
        umid: '55.123123',
        press: '932.456',
    },
    {
        temp: '28.0001',
        umid: 'NaN',
        press: '933.271828',
    },
    {
        temp: '30.13579',
        umid: '49.9999',
        press: 'NaN',
    },
    {
        temp: 'NaN',
        umid: '67.818181',
        press: '927.424242',
    },
    {
        temp: '21.2468',
        umid: 'NaN',
        press: '926.0002',
    },
    {
        temp: '32.777777',
        umid: '46.5555',
        press: 'NaN',
    },
    {
        temp: 'NaN',
        umid: '74.123456',
        press: '924.8642',
    },
    {
        temp: '18.919191',
        umid: 'NaN',
        press: '923.919191',
    },
    {
        temp: '34.246813',
        umid: '44.271828',
        press: 'NaN',
    },
    {
        temp: 'NaN',
        umid: '80.13579',
        press: '921.777777',
    },
    {
        temp: '15.5555',
        umid: 'NaN',
        press: '920.10101',
    },
    {
        temp: '36.9999',
        umid: '40.4242',
        press: 'NaN',
    },
    {
        temp: 'NaN',
        umid: '88.2468',
        press: '917.333333',
    },
    {
        temp: '12.8642',
        umid: 'NaN',
        press: '916.654321',
    },
    {
        temp: '39.314159',
        umid: '36.919191',
        press: 'NaN',
    },
    {
        temp: 'NaN',
        umid: '94.55555',
        press: '914.271828',
    },
    {
        temp: '9.123123',
        umid: 'NaN',
        press: '913.000001',
    },
    {
        temp: '42.80808',
        umid: '32.10101',
        press: 'NaN',
    },
    {
        temp: 'NaN',
        umid: '98.424242',
        press: '910.777777',
    },
    {
        temp: '6.246813',
        umid: 'NaN',
        press: '909.13579',
    },
    {
        temp: '45.919191',
        umid: '29.5555',
        press: 'NaN',
    },
    {
        temp: 'NaN',
        umid: '102.9191',
        press: '906.8642',
    },
    {
        temp: '3.0002',
        umid: 'NaN',
        press: '905.424242',
    },
    {
        temp: '48.13579',
        umid: '25.2468',
        press: 'NaN',
    },
    {
        temp: 'NaN',
        umid: '106.777777',
        press: '902.10101',
    },
    {
        temp: '-1.55555',
        umid: 'NaN',
        press: '901.919191',
    },
    {
        temp: '51.424242',
        umid: '22.8642',
        press: 'NaN',
    },
    {
        temp: 'NaN',
        umid: 'NaN',
        press: '931.2468',
    },
    {
        temp: '27.818181',
        umid: 'NaN',
        press: 'NaN',
    },
    {
        temp: 'NaN',
        umid: '58.777777',
        press: 'NaN',
    },
    {
        temp: 'NaN',
        umid: 'NaN',
        press: '928.13579',
    },
    {
        temp: '29.5555',
        umid: 'NaN',
        press: 'NaN',
    },
    {
        temp: 'NaN',
        umid: '63.246813',
        press: 'NaN',
    },
    {
        temp: 'NaN',
        umid: 'NaN',
        press: '933.9999',
    },
    {
        temp: '31.10101',
        umid: 'NaN',
        press: 'NaN',
    },
    {
        temp: 'NaN',
        umid: '67.424242',
        press: 'NaN',
    },
    {
        temp: 'NaN',
        umid: 'NaN',
        press: '926.55555',
    },
    {
        temp: '22.0001',
        umid: 'NaN',
        press: 'NaN',
    },
    {
        temp: 'NaN',
        umid: '71.80808',
        press: 'NaN',
    },
    {
        temp: 'NaN',
        umid: 'NaN',
        press: '924.314159',
    },
    {
        temp: '18.919191',
        umid: 'NaN',
        press: 'NaN',
    },
    {
        temp: 'NaN',
        umid: '75.13579',
        press: 'NaN',
    },
    {
        temp: 'NaN',
        umid: 'NaN',
        press: '921.777777',
    },
    {
        temp: '14.2468',
        umid: 'NaN',
        press: 'NaN',
    },
    {
        temp: 'NaN',
        umid: '80.9191',
        press: 'NaN',
    },
    {
        temp: 'NaN',
        umid: 'NaN',
        press: '918.246813',
    },
    {
        temp: '10.55555',
        umid: 'NaN',
        press: 'NaN',
    },
    {
        temp: 'NaN',
        umid: '85.424242',
        press: 'NaN',
    },
    {
        temp: 'NaN',
        umid: 'NaN',
        press: '915.8642',
    },
    {
        temp: '6.777777',
        umid: 'NaN',
        press: 'NaN',
    },
    {
        temp: 'NaN',
        umid: '90.2468',
        press: 'NaN',
    },
    {
        temp: 'NaN',
        umid: 'NaN',
        press: '912.10101',
    },
    {
        temp: '2.919191',
        umid: 'NaN',
        press: 'NaN',
    },
    {
        temp: 'NaN',
        umid: '95.5555',
        press: 'NaN',
    },
    {
        temp: 'NaN',
        umid: 'NaN',
        press: '909.424242',
    },
    {
        temp: '-1.246813',
        umid: 'NaN',
        press: 'NaN',
    },
    {
        temp: 'NaN',
        umid: '99.80808',
        press: 'NaN',
    },
    {
        temp: 'NaN',
        umid: 'NaN',
        press: '906.777777',
    },
    {
        temp: '-5.13579',
        umid: 'NaN',
        press: 'NaN',
    },
    {
        temp: 'NaN',
        umid: '104.314159',
        press: 'NaN',
    },
    {
        temp: 'NaN',
        umid: 'NaN',
        press: '903.000001',
    },
    {
        temp: '-8.424242',
        umid: 'NaN',
        press: 'NaN',
    },
    {
        temp: 'NaN',
        umid: '108.777777',
        press: 'NaN',
    },
    {
        temp: 'NaN',
        umid: 'NaN',
        press: '900.2468',
    },
    {
        temp: '-11.919191',
        umid: 'NaN',
        press: 'NaN',
    },
    {
        temp: 'NaN',
        umid: '112.10101',
        press: 'NaN',
    },
    {
        temp: 'NaN',
        umid: 'NaN',
        press: '897.55555',
    },

    {
        temp: '25.918273',
        umid: '61.123123',
        press: '930.5555',
    },
    {
        temp: 'NaN',
        umid: '58.2468',
        press: '931.777777',
    },
    {
        temp: '27.424242',
        umid: 'NaN',
        press: '932.10101',
    },
    {
        temp: '28.55555',
        umid: '63.919191',
        press: 'NaN',
    },
    {
        temp: 'NaN',
        umid: 'NaN',
        press: '928.246813',
    },
    {
        temp: '30.8642',
        umid: '55.777777',
        press: '933.314159',
    },
    {
        temp: '22.13579',
        umid: 'NaN',
        press: 'NaN',
    },
    {
        temp: 'NaN',
        umid: '68.424242',
        press: 'NaN',
    },
    {
        temp: '31.2468',
        umid: '57.10101',
        press: '934.80808',
    },
    {
        temp: '29.999999',
        umid: 'NaN',
        press: '927.777777',
    },
    {
        temp: 'NaN',
        umid: 'NaN',
        press: 'NaN',
    },
    {
        temp: '18.314159',
        umid: '72.55555',
        press: '925.13579',
    },
    {
        temp: '26.777777',
        umid: '60.2468',
        press: 'NaN',
    },
    {
        temp: 'NaN',
        umid: '65.919191',
        press: '929.424242',
    },
    {
        temp: '33.10101',
        umid: 'NaN',
        press: '936.000001',
    },
    {
        temp: '24.246813',
        umid: '59.80808',
        press: '930.8642',
    },
    {
        temp: 'NaN',
        umid: 'NaN',
        press: '921.777777',
    },
    {
        temp: '35.5555',
        umid: '48.314159',
        press: 'NaN',
    },
    {
        temp: '20.919191',
        umid: '74.10101',
        press: '926.2468',
    },
    {
        temp: 'NaN',
        umid: '52.777777',
        press: '933.919191',
    },
    {
        temp: '37.80808',
        umid: 'NaN',
        press: '938.55555',
    },
    {
        temp: '15.424242',
        umid: '80.246813',
        press: 'NaN',
    },
    {
        temp: 'NaN',
        umid: 'NaN',
        press: '917.10101',
    },
    {
        temp: '39.13579',
        umid: '42.8642',
        press: '940.777777',
    },
    {
        temp: '17.777777',
        umid: 'NaN',
        press: '920.314159',
    },
    {
        temp: 'NaN',
        umid: '88.55555',
        press: 'NaN',
    },
    {
        temp: '41.2468',
        umid: '39.10101',
        press: '942.424242',
    },
    {
        temp: '13.000001',
        umid: '84.919191',
        press: '916.80808',
    },
    {
        temp: 'NaN',
        umid: 'NaN',
        press: 'NaN',
    },
    {
        temp: '43.55555',
        umid: '35.246813',
        press: '944.13579',
    },
    {
        temp: '10.8642',
        umid: '92.777777',
        press: '915.10101',
    },
    {
        temp: 'NaN',
        umid: '45.919191',
        press: 'NaN',
    },
    {
        temp: '45.314159',
        umid: 'NaN',
        press: '946.2468',
    },
    {
        temp: '8.246813',
        umid: '96.55555',
        press: '913.424242',
    },
    {
        temp: 'NaN',
        umid: 'NaN',
        press: '909.80808',
    },
    {
        temp: '47.777777',
        umid: '28.10101',
        press: '948.8642',
    },
    {
        temp: '5.919191',
        umid: '100.2468',
        press: 'NaN',
    },
    {
        temp: 'NaN',
        umid: '52.55555',
        press: '951.13579',
    },
    {
        temp: '49.10101',
        umid: 'NaN',
        press: '950.777777',
    },
    {
        temp: '2.424242',
        umid: '104.919191',
        press: '905.246813',
    },
    {
        temp: '52.13579',
        umid: '24.55555',
        press: '955.314159',
    },
    {
        temp: 'NaN',
        umid: '61.80808',
        press: '934.2468',
    },
    {
        temp: '18.424242',
        umid: 'NaN',
        press: '921.777777',
    },
    {
        temp: '33.919191',
        umid: '48.10101',
        press: 'NaN',
    },
    {
        temp: 'NaN',
        umid: 'NaN',
        press: '917.8642',
    },
    {
        temp: '7.246813',
        umid: '94.55555',
        press: '912.13579',
    },
    {
        temp: '41.777777',
        umid: '36.2468',
        press: '944.919191',
    },
    {
        temp: 'NaN',
        umid: '58.314159',
        press: 'NaN',
    },
    {
        temp: '12.80808',
        umid: 'NaN',
        press: '918.10101',
    },
    {
        temp: '28.55555',
        umid: '65.919191',
        press: '931.424242',
    },
    {
        temp: 'NaN',
        umid: 'NaN',
        press: 'NaN',
    },
    {
        temp: '46.2468',
        umid: '31.777777',
        press: '947.55555',
    },
    {
        temp: '15.13579',
        umid: '82.246813',
        press: '920.314159',
    },
    {
        temp: 'NaN',
        umid: '44.10101',
        press: '936.80808',
    },
    {
        temp: '38.919191',
        umid: 'NaN',
        press: '941.2468',
    },
    {
        temp: '20.55555',
        umid: '71.424242',
        press: 'NaN',
    },
    {
        temp: 'NaN',
        umid: 'NaN',
        press: '909.777777',
    },
    {
        temp: '54.80808',
        umid: '22.13579',
        press: '958.10101',
    },
    {
        temp: '9.314159',
        umid: '97.55555',
        press: '914.919191',
    },
    {
        temp: 'NaN',
        umid: '53.246813',
        press: 'NaN',
    },
    {
        temp: '26.10101',
        umid: 'NaN',
        press: '929.424242',
    },
    {
        temp: '44.55555',
        umid: '34.80808',
        press: '945.13579',
    },
    {
        temp: 'NaN',
        umid: 'NaN',
        press: '901.2468',
    },
    {
        temp: '3.777777',
        umid: '108.919191',
        press: '906.55555',
    },
    {
        temp: '36.246813',
        umid: '41.314159',
        press: '939.80808',
    },
    {
        temp: 'NaN',
        umid: '66.10101',
        press: '933.424242',
    },
    {
        temp: '23.919191',
        umid: 'NaN',
        press: '927.777777',
    },
    {
        temp: '48.13579',
        umid: '29.55555',
        press: '949.246813',
    },
    {
        temp: 'NaN',
        umid: 'NaN',
        press: '912.314159',
    },
    {
        temp: '-2.80808',
        umid: '112.424242',
        press: '899.10101',
    },
    {
        temp: '31.55555',
        umid: '50.777777',
        press: '935.919191',
    },
    {
        temp: 'NaN',
        umid: '38.2468',
        press: 'NaN',
    },
    {
        temp: '17.10101',
        umid: 'NaN',
        press: '923.55555',
    },
    {
        temp: '50.424242',
        umid: '27.80808',
        press: '952.13579',
    },
    {
        temp: 'NaN',
        umid: 'NaN',
        press: '905.777777',
    },
    {
        temp: '11.246813',
        umid: '89.314159',
        press: '917.424242',
    },
    {
        temp: '42.55555',
        umid: '33.10101',
        press: '943.80808',
    },
    {
        temp: 'NaN',
        umid: '72.919191',
        press: 'NaN',
    },
    {
        temp: '29.13579',
        umid: 'NaN',
        press: '932.2468',
    },
    {
        temp: '56.777777',
        umid: '19.55555',
        press: '960.10101',
    }
]


export function getDados() {
    let number = Math.floor(Math.random() * dados.length) + 1
    return dados[number]
}