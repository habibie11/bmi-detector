export const useBmi = () => {
    const calculateBmi = (weight, height) => {
        if (!weight || !height || height <= 0) return 0
        const heightInMeters = height / 100
        const bmi = weight / (heightInMeters * heightInMeters)
        return parseFloat(bmi.toFixed(1))
    }

    const getCategory = (bmi) => {
        if (bmi < 18.5) return { label: 'Underweight', color: 'text-blue-500', bg: 'bg-blue-100' }
        if (bmi >= 18.5 && bmi <= 24.9) return { label: 'Normal', color: 'text-green-500', bg: 'bg-green-100' }
        if (bmi >= 25 && bmi <= 29.9) return { label: 'Overweight', color: 'text-orange-500', bg: 'bg-orange-100' }
        return { label: 'Obesitas', color: 'text-red-500', bg: 'bg-red-100' }
    }

    const calculateIdealWeight = (height) => {
        if (!height || height <= 0) return null
        const heightInMeters = height / 100
        const minIdeal = 18.5 * (heightInMeters * heightInMeters)
        const maxIdeal = 24.9 * (heightInMeters * heightInMeters)
        return {
            min: parseFloat(minIdeal.toFixed(1)),
            max: parseFloat(maxIdeal.toFixed(1))
        }
    }

    return {
        calculateBmi,
        getCategory,
        calculateIdealWeight
    }
}
