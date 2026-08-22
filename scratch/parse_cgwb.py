import csv
import json
import re

csv_data = """_id,SlNo,Station,Agency,State LGD Code,State,District LGD Code,District,Tehsil,Block,Village,River,Basin,Tributary,Subtributary,SubSubtributary,Local River,Latitude,Longitude,RL_MSL,Data Acquisition Time,Groundwater Level Quarterly Manual (meter)
1,1,Abdullapur,CGWB,6,Haryana,70,PANCHKULA,KALKA,PINJORE,Abdullapur,-,-,-,-,-,-,30.79472222,76.91638889,,10-01-2021 00:00,4.45
9,9,Achheja,CGWB,6,Haryana,619,Palwal,HODAL,HODAL,Achheja,-,-,-,-,-,-,28.04583333,77.46666667,,30-01-2022 07:00,10.1
11,11,Adampur,CGWB,6,Haryana,701,Charkhi Dadri,DADRI,DADRI-II,Adampur,-,-,-,-,-,-,28.51666667,76.21666667,,20-05-2022 06:00,15.5
12,12,Adampur-Pz,CGWB,6,Haryana,63,HISAR,ADAMPUR,ADAMPUR,Adampur,-,-,-,-,-,-,29.27833333,75.49194444,,20-05-2022 06:00,2.8
18,18,Adhoya-Pz,CGWB,6,Haryana,68,KURUKSHETRA,PEHOWA,PEHOWA,Adhoya,-,-,-,-,-,-,30.06805556,76.48888889,,20-05-2022 06:00,40.67
19,19,Agaon-Pz,CGWB,6,Haryana,604,Nuh,FEROZPUR JHIRKA,FIROZEPUR JHIRKA,Agaon,-,-,-,-,-,-,27.73055556,76.96527778,,20-05-2022 06:00,16.8
20,20,Agroha,CGWB,6,Haryana,63,HISAR,HISSAR,AGROHA,Agroha,-,-,-,-,-,-,29.30833333,75.65000000,,20-08-2023 00:00,10.8
32,32,Aharwan M,CGWB,6,Haryana,61,FATEHABAD,RATIA,RATIA,Aharwan Med,-,-,-,-,-,-,29.60777778,75.54166667,,10-01-2021 00:00,71.2
40,40,Ahmadpur Majra-DW,CGWB,6,Haryana,75,SONIPAT,GOHANA,MUNDLANA,Ahmadpur Majra,-,-,-,-,-,-,29.21777778,76.69194444,,20-05-2022 06:00,7.98
41,41,Ahulana,CGWB,6,Haryana,75,SONIPAT,GOHANA,KATHURA,Ahulana,-,-,-,-,-,-,29.11944444,76.64583333,,10-01-2021 00:00,1.65
51,51,Ajaib-DW,CGWB,6,Haryana,73,ROHTAK,MAHAM,MEHAM,Ajaib,-,-,-,-,-,-,28.97500000,76.42194444,,20-05-2022 06:00,2.45
52,52,Ajrana Kalan S,CGWB,6,Haryana,68,KURUKSHETRA,SHAHBAD,THANESAR,Ajrana Kalan S,-,-,-,-,-,-,30.09583333,76.77083333,,20-05-2022 06:00,45.8
54,54,Akaira,CGWB,6,Haryana,604,Nuh,NUH,NUH,Akaira,-,-,-,-,-,-,28.00833333,77.00416667,,10-01-2021 00:00,3.35
60,60,Alak Pura-DW,CGWB,6,Haryana,59,BHIWANI,BAWANI KHERA,BAWANI KHERA,Alak Pura,-,-,-,-,-,-,29.00138889,76.08388889,,20-05-2022 06:00,3.9
61,61,Alampur-DW,CGWB,6,Haryana,59,BHIWANI,TOSHAM,TOSHAM,Alampur,-,-,-,-,-,-,28.80000000,75.83277778,,20-05-2022 06:00,11.3
62,62,Alewa,CGWB,6,Haryana,65,JIND,JIND,ALEWA,Alewa,-,-,-,-,-,-,29.47083333,76.45416667,,31-08-2021 06:00,42.42
73,73,Ali Mohmmad,CGWB,6,Haryana,74,SIRSA,SIRSA,NATHUSARI CHOPRA,Ali Mohmmad,-,-,-,-,-,-,29.46250000,75.10500000,,20-05-2022 06:00,28
82,82,Ambala Cantt,CGWB,6,Haryana,58,AMBALA,AMBALA,AMBALA-I,Ambala Cantt,-,-,-,-,-,-,30.38333333,76.76250000,,10-01-2021 00:00,1.93
106,106,Amin S,CGWB,6,Haryana,67,KARNAL,NILOKHERI,NILOKHERI,Amin S,-,-,-,-,-,-,29.87222222,76.84444444,,10-01-2021 00:00,33.92
127,127,Anta-Pz,CGWB,6,Haryana,65,JIND,SAFIDON,SAFIDON,Anta,-,-,-,-,-,-,29.41555556,76.72083333,,20-05-2022 06:00,20.7
128,128,Antawa-Pz,CGWB,6,Haryana,76,YAMUNANAGAR,JAGADHRI,RADAUR,Antawa,-,-,-,-,-,-,30.10000000,77.11666667,,20-05-2022 06:00,32.15
130,130,Assandh-Pz,CGWB,6,Haryana,67,KARNAL,ASSANDH,ASSANDH,Assandh,-,-,-,-,-,-,29.52277778,76.60416667,,20-05-2022 06:00,19.85
133,133,Atela-PZ,CGWB,6,Haryana,701,Charkhi Dadri,BADHRA,BADHRA,Atela,-,-,-,-,-,-,28.57833333,76.10583333,,20-05-2022 06:00,26.58
169,169,Badopal,CGWB,6,Haryana,61,FATEHABAD,FATEHABAD,FATEHABAD,Badopal,-,-,-,-,-,-,29.44583333,75.55000000,,10-01-2021 00:00,2.51
294,294,Ballabhgarh,CGWB,6,Haryana,60,FARIDABAD,BALLABGARH,BALLABGARH,Ballabhgarh,-,-,-,-,-,-,28.34583333,77.32083333,,10-01-2021 00:00,29.37
374,374,Barda-DW,CGWB,6,Haryana,69,MAHENDRAGARH,NARNAUL,MAHENDARGARH,Barda,-,-,-,-,-,-,28.33333333,76.00333333,,20-05-2022 06:00,61.5
379,379,Baroda,CGWB,6,Haryana,65,JIND,NARWANA,UCHANA,Baroda,-,-,-,-,-,-,29.43888889,76.18888889,,10-01-2021 00:00,19
405,405,Barwala,CGWB,6,Haryana,70,PANCHKULA,PANCHKULA,BARWALA,Barwala,-,-,-,-,-,-,30.55416667,76.91666667,,31-08-2021 06:00,6.83
576,576,Bhiwani,CGWB,6,Haryana,59,BHIWANI,BHIWANI,BHIWANI,Bhiwani,-,-,-,-,-,-,28.78333333,76.13333333,,20-05-2022 06:00,4.6
782,782,Chika-Pz,CGWB,6,Haryana,66,KAITHAL,GULHA,GULHA,Chika,-,-,-,-,-,-,30.04861111,76.34388889,,20-05-2022 06:00,48.2
859,859,Dabwali,CGWB,6,Haryana,74,SIRSA,DABWALI,DABWALI,Dabwali,-,-,-,-,-,-,29.95416667,74.73750000,,10-01-2021 00:00,8.75
1079,1079,Ellenabed,CGWB,6,Haryana,74,SIRSA,ELLLENABAD,ELLLENABAD,Ellenabed,-,-,-,-,-,-,29.46666667,74.63333333,,20-05-2022 06:00,25.5
1084,1084,Faridabad,CGWB,6,Haryana,60,FARIDABAD,BALLABGARH,FARIDABAD,Faridabad,-,-,-,-,-,-,28.42500000,77.30416667,,20-05-2022 06:00,26.1
1093,1093,Farrukh Nagar-Pz,CGWB,6,Haryana,62,GURUGRAM,GURGAON,FARUKHNAGAR,Farrukh Nagar,-,-,-,-,-,-,28.44722222,76.82500000,,20-05-2022 06:00,22.8
1147,1147,Ganaur-Pz,CGWB,6,Haryana,75,SONIPAT,GANAUR,GANAUR,Ganaur,-,-,-,-,-,-,29.13333333,77.01444444,,20-05-2022 06:00,32.16
1179,1179,Gharaunda-Pz,CGWB,6,Haryana,67,KARNAL,GHARAUNDA,GHARAUNDA,Gharaunda,-,-,-,-,-,-,29.53611111,76.96944444,,20-05-2022 06:00,32.8
1220,1220,Gohana1,CGWB,6,Haryana,75,SONIPAT,GOHANA,GOHANA,Gohana,-,-,-,-,-,-,29.13944444,76.71527778,,10-01-2021 00:00,20.83
1351,1351,Hansi S,CGWB,6,Haryana,63,HISAR,HANSI,HANSI,Hansi S,-,-,-,-,-,-,29.18333333,75.96583333,,20-05-2022 06:00,6.7
1400,1400,Hathin,CGWB,6,Haryana,619,Palwal,HATHIN,HATHIN,Hathin,-,-,-,-,-,-,28.04583333,77.24166667,,20-05-2022 06:00,11.2
1425,1425,Hissar,CGWB,6,Haryana,63,HISAR,HISSAR,HISAR - I,Hissar,-,-,-,-,-,-,29.15416667,75.71666667,,10-01-2021 00:00,6.54
1438,1438,Hodel1,CGWB,6,Haryana,619,Palwal,HODAL,HODAL,Hodel,-,-,-,-,-,-,27.88333333,77.35000000,,20-05-2022 06:00,17.1
1461,1461,Indri,CGWB,6,Haryana,67,KARNAL,INDRI,INDRI,Indri,-,-,-,-,-,-,29.88055556,77.06250000,,20-05-2022 06:00,11.95
1527,1527,Jagadhri-Pz,CGWB,6,Haryana,76,YAMUNANAGAR,JAGADHRI,JAGADHRI,Jagadhri,-,-,-,-,-,-,30.16666667,77.30000000,,20-05-2022 06:00,18.45
1657,1657,Jhajjar,CGWB,6,Haryana,64,JHAJJAR,JHAJJAR,JHAJJAR,Jhajjar,-,-,-,-,-,-,28.61666667,76.65555556,,10-01-2021 00:00,1.64
1723,1723,Jind-Pz,CGWB,6,Haryana,65,JIND,JIND,JIND,Jind,-,-,-,-,-,-,29.32138889,76.30694444,,20-05-2022 06:00,26.8
1775,1775,Kaithal S,CGWB,6,Haryana,66,KAITHAL,KAITHAL,KAITHAL,Kaithal S,-,-,-,-,-,-,29.80000000,76.40000000,,20-05-2022 06:00,31.71
1804,1804,Kalanaur,CGWB,6,Haryana,73,ROHTAK,ROHTAK,KALANAUR,Kalanaur,-,-,-,-,-,-,28.82916667,76.39583333,,20-05-2022 06:00,2.77
1814,1814,Kalayat,CGWB,6,Haryana,66,KAITHAL,KAITHAL,KALAYAT,Kalayat,-,-,-,-,-,-,29.67916667,76.25277778,,10-01-2021 00:00,2.9
2043,2043,Kharkhauda,CGWB,6,Haryana,75,SONIPAT,KHARKHODA,KHARHAUDA,Kharkhauda,-,-,-,-,-,-,28.87916667,76.91250000,,20-05-2022 06:00,9
2207,2207,Kosli,CGWB,6,Haryana,72,REWARI,KOSLI,NAHAR,Kosli,-,-,-,-,-,-,28.41388889,76.48333333,,10-01-2021 00:00,17.03
2334,2334,Loharu-pz,CGWB,6,Haryana,59,BHIWANI,LOHARU,LOHARU,Loharu,-,-,-,-,-,-,28.41666667,75.81666667,,20-05-2022 06:00,77
2434,2434,Manesar-Pz,CGWB,6,Haryana,62,GURUGRAM,SOHANA,GURGAON,Manesar,-,-,-,-,-,-,28.35250000,76.95472222,,31-08-2021 06:00,38.93
2839,2839,Naraingarh,CGWB,6,Haryana,58,AMBALA,NARAINGARH,NARAINGARH,Naraingarh,-,-,-,-,-,-,30.47083333,77.12500000,,10-01-2021 00:00,14.62
2855,2855,Narnaul,CGWB,6,Haryana,69,MAHENDRAGARH,NARNAUL,NARNAUL,Narnaul,-,-,-,-,-,-,28.05000000,76.11250000,,10-01-2021 00:00,6.9
2886,2886,Nuh,CGWB,6,Haryana,604,Nuh,NUH,NUH,Nuh,-,-,-,-,-,-,28.10416667,77.00416667,,10-01-2021 00:00,2.67
2926,2926,Palwal,CGWB,6,Haryana,619,Palwal,PALWAL,PALWAL,Palwal,-,-,-,-,-,-,28.15000000,77.32500000,,10-01-2021 00:00,7.37
2983,2983,Pataudi-Pz,CGWB,6,Haryana,62,GURUGRAM,PATAUDI,PATAUDI,Pataudi,-,-,-,-,-,-,28.33750000,76.75416667,,20-05-2022 06:00,41.65
3025,3025,Pehowa 2(m),CGWB,6,Haryana,68,KURUKSHETRA,PEHOWA,PEHOWA,Pehowa 2(m),-,-,-,-,-,-,29.98333333,76.58055556,,10-01-2021 00:00,43.02
3082,3082,Pillukhera,CGWB,6,Haryana,65,JIND,SAFIDON,PILUKHERA,Pillukhera,-,-,-,-,-,-,29.33611111,76.48750000,,20-05-2022 06:00,4.98
3129,3129,Punhana,CGWB,6,Haryana,604,Nuh,PUNHANA,PUNHANA,Punhana,-,-,-,-,-,-,27.86250000,77.20416667,,20-05-2022 06:00,14.9
3141,3141,Radaur S,CGWB,6,Haryana,76,YAMUNANAGAR,JAGADHRI,RADAUR,Radaur S,-,-,-,-,-,-,30.02500000,77.15000000,,10-01-2021 00:00,14.98
3173,3173,Raipur Rani-Pz,CGWB,6,Haryana,70,PANCHKULA,PANCHKULA,RAIPUR RANI,Raipur Rani,-,-,-,-,-,-,30.58333333,77.01666667,,10-01-2021 00:00,2.63
3252,3252,Ratia,CGWB,6,Haryana,61,FATEHABAD,RATIA,RATIA,Ratia,-,-,-,-,-,-,29.68750000,75.57777778,,01-01-2023 00:00,57.1
3285,3285,Rohtak,CGWB,6,Haryana,73,ROHTAK,ROHTAK,ROHTAK,Rohtak,-,-,-,-,-,-,28.88333333,76.58333333,,20-05-2022 06:00,4.69
3344,3344,Sadhaura,CGWB,6,Haryana,76,YAMUNANAGAR,BILASPUR,SADHAURA,Sadhaura,-,-,-,-,-,-,30.40000000,77.22083333,,10-01-2021 00:00,4.83
3388,3388,Safidon 2(m),CGWB,6,Haryana,65,JIND,SAFIDON,SAFIDON,Safidon 2(m),-,-,-,-,-,-,29.40416667,76.65555556,,10-01-2021 00:00,20.85
3404,3404,Saha M,CGWB,6,Haryana,58,AMBALA,BARARA,BARARA,Saha M,-,-,-,-,-,-,30.30833333,76.97083333,,20-05-2022 06:00,72.7
3461,3461,Samalkha-Pz,CGWB,6,Haryana,71,PANIPAT,SAMALKHA,SAMALKHA,Samalkha,-,-,-,-,-,-,29.23611111,77.01388889,,20-05-2022 06:00,36.48
3576,3576,Shahbad 1(d),CGWB,6,Haryana,68,KURUKSHETRA,SHAHBAD,SHAHBAD,Shahbad 1(d),-,-,-,-,-,-,30.16666667,76.86666667,,20-05-2022 06:00,49.9
3589,3589,Shahzadpur,CGWB,6,Haryana,58,AMBALA,NARAINGARH,SHAHZADPUR,Shahzadpur,-,-,-,-,-,-,30.44166667,77.02083333,,20-05-2022 06:00,3.7
3665,3665,Sirsa-DW,CGWB,6,Haryana,59,BHIWANI,BHIWANI,BHIWANI,Sirsa,-,-,-,-,-,-,28.77500000,76.25000000,,20-05-2022 06:00,9.7
3677,3677,Sirsa-Pz,CGWB,6,Haryana,74,SIRSA,SIRSA,SIRSA,Sirsa,-,-,-,-,-,-,29.53583333,75.04944444,,10-01-2021 00:00,46.01
3694,3694,Siwani,CGWB,6,Haryana,59,BHIWANI,SIWANI,SIWANI,Siwani,-,-,-,-,-,-,28.89583333,75.60416667,,10-01-2021 00:00,12.35
3706,3706,Siwan-Pz,CGWB,6,Haryana,66,KAITHAL,KAITHAL,KAITHAL,Siwan,-,-,-,-,-,-,29.88333333,76.35388889,,10-01-2021 00:00,45.83
3716,3716,Sohna,CGWB,6,Haryana,62,GURUGRAM,SOHANA,SOHANA,Sohna,-,-,-,-,-,-,28.24444444,77.06944444,,20-05-2022 06:00,31.3
3797,3797,Taraori-Pz,CGWB,6,Haryana,67,KARNAL,NILOKHERI,NILOKHERI,Taraori,-,-,-,-,-,-,29.79833333,76.92944444,,20-05-2022 06:00,23.87
3870,3870,Tohana,CGWB,6,Haryana,61,FATEHABAD,TOHANA,TOHANA,Tohana,-,-,-,-,-,-,29.70416667,75.89583333,,20-05-2022 06:00,18.5
3876,3876,Tosham,CGWB,6,Haryana,59,BHIWANI,TOSHAM,TOSHAM,Tosham,-,-,-,-,-,-,28.87500000,75.91666667,,10-01-2021 00:00,4.65
3904,3904,Uchana,CGWB,6,Haryana,65,JIND,NARWANA,UCHANA,Uchana,-,-,-,-,-,-,29.46666667,76.18333333,,10-01-2021 00:00,20.81
3924,3924,Uklana,CGWB,6,Haryana,63,HISAR,HISSAR,UKLANA,Uklana,-,-,-,-,-,-,29.49861111,75.87916667,,20-05-2022 06:00,13.5
3981,3981,Yara-PZ,CGWB,6,Haryana,68,KURUKSHETRA,SHAHBAD,SHAHBAD,Yara,-,-,-,-,-,-,30.14166667,76.95138889,,20-05-2022 06:00,47.18
"""

def capitalize_words(s):
    return ' '.join(word.capitalize() for word in s.split())

def parse_cgwb():
    reader = csv.DictReader(csv_data.strip().split('\n'))
    districts_dict = {}
    villages_list = []
    seen_villages = set()

    for row in reader:
        dist_code = row['District LGD Code'].strip()
        dist_name = capitalize_words(row['District'].strip())
        tehsil = capitalize_words(row['Tehsil'].strip()) if row['Tehsil'] and row['Tehsil'] != '-' else ''
        block = capitalize_words(row['Block'].strip()) if row['Block'] and row['Block'] != '-' else ''
        village_name = row['Village'].strip() if row['Village'] and row['Village'] != '-' else row['Station'].strip()
        station_name = row['Station'].strip()
        lat = float(row['Latitude']) if row['Latitude'] else None
        lng = float(row['Longitude']) if row['Longitude'] else None

        if not dist_name or not lat or not lng:
            continue

        if dist_code not in districts_dict:
            districts_dict[dist_code] = {
                "id": int(dist_code),
                "name": dist_name,
                "code": dist_name[:3].upper()
            }

        # Unique key for village
        key = f"{dist_code}_{village_name}_{station_name}"
        if key not in seen_villages:
            seen_villages.add(key)
            # LGD code logic
            lgd = f"0{dist_code}{len(seen_villages):03d}"
            villages_list.append({
                "lgdCode": lgd,
                "villageName": village_name,
                "stationName": station_name,
                "district": dist_name,
                "districtLgdCode": int(dist_code),
                "tehsil": tehsil,
                "block": block,
                "latitude": lat,
                "longitude": lng
            })

    districts_list = sorted(list(districts_dict.values()), key=lambda x: x['name'])
    
    with open('/Users/jainamdavda/Downloads/SIH26-backend 2/Backend/src/data/villages.json', 'w') as f:
        json.dump(villages_list, f, indent=2)

    print(f"Extracted {len(districts_list)} unique districts and {len(villages_list)} unique CGWB station villages.")

if __name__ == "__main__":
    parse_cgwb()
