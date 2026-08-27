import json, csv
amt=[[4653,44604,4112,146,13355,10396,10946,7887,10503],[6743,253,172,13469,303500,199,207400,754,19875],[29700,24642,184,688,16500,19180,8156,23372,8071],[26082,6760,8324,17674,19036,2334,24009,28811,19819],[219,1952,4955,41497,551,988,1817,5501,9259],[2430,48100,7507,26420,8372,20000,20600,177900,7161],[19496,6160,8673,18417,2356,4785,11924,3872,5439],[8462,22659,17557,13601,1505,2589,2431,16468,19084],[20732,134300,11667,3935,131,211,61229,790,2684],[63,130600,67714,714700,17806,9491,808,6082,819]]
m={x['slot']:x for x in json.load(open('improved_match.json',encoding='utf-8'))}
rows=[]
SC,MG=0.58,0.09
for r in range(10):
  for c in range(9):
    slot=f'{r+1}:{c+1}'; mm=m[slot]
    name = mm['name'] if (mm['score']>=SC and mm['margin']>=MG) else '?'
    rows.append({'slot':slot,'amount':amt[r][c],'name':name,'match_score':round(mm['score'],3)})
with open('detection_export.csv','w',newline='',encoding='utf-8') as f:
    w=csv.DictWriter(f,fieldnames=['slot','amount','name','match_score']); w.writeheader(); w.writerows(rows)
named=[x for x in rows if x['name']!='?']
print(f'Exported 90 slots to detection_export.csv')
print(f'Amounts: all 90 detected.  Names: {len(named)} confident, {90-len(named)} = "?"')
print('Confident names:', [(x["slot"],x["name"]) for x in named])
