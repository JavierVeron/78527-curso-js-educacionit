export const getDolares = async () => {
    const response = await fetch('https://dolarapi.com/v1/dolares');
    const data = await response.json();
    
    return data;
}