import * as readline from 'readline'
import countryData from './country_codes.json'

const countries: Record<string, string> = countryData;

const readInputLine = readline.createInterface({
    input: process.stdin,
    output: process.stdout
})

readInputLine.question("Enter country code: ", (countryCodeInput) => {
    const countryCode = countryCodeInput.trim().toUpperCase()

    if(!countries[countryCode]){
        console.log("invalid country code")
        readInputLine.close()
        return
    }

    const countryName = countries[countryCode]

    console.log('Country name is: ', countryName)

    readInputLine.close()
})

export {readInputLine}