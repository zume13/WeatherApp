export interface Iforecasts {

    weatherInfos : IWeatherInfos;
    fiveDayForecasts: IFiveDayForecast[];

}

export interface IWeatherInfos {
 
    city : string,
    date : string,
    country: string,
    description : string,
    icon : string, 
    visibility : number,
    temp : number,
    feels : number,
    humidity : number,
    speed : number         

}

export interface IFiveDayForecast{

    city: string;
    date: string;         
    country: string;
    description: string;
    icon: string;
    visibility: number;
    temp: number;
    feels: number;
    humidity: number;
    speed: number;

}