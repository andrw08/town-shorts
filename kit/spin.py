"""python3 kit/spin.py  -> really spins: picks a random person who hasn't had a video, and 8 names for the wheel. Adults only."""
import random,re,os
P={'sports legend':['LIONEL MESSI','SERENA WILLIAMS','USAIN BOLT','SIMONE BILES','MICHAEL JORDAN','LEBRON JAMES','STEPHEN CURRY','TOM BRADY','PELE','MICHAEL PHELPS','LEWIS HAMILTON','ROGER FEDERER','TONY HAWK','SHAQUILLE ONEAL','PATRICK MAHOMES','NAOMI OSAKA','KYLIAN MBAPPE','CRISTIANO RONALDO'],
'streamer':['KAI CENAT','MRBEAST','ISHOWSPEED','NINJA','MARKIPLIER','JACKSEPTICEYE','POKIMANE','MARK ROBER','VALKYRAE','KSI','RYAN TRAHAN'],
'celebrity':['TAYLOR SWIFT','DWAYNE JOHNSON','BRUNO MARS','ZENDAYA','TOM HOLLAND','BEYONCE','SELENA GOMEZ','JACKIE CHAN','ARIANA GRANDE','ED SHEERAN','KEANU REEVES','BILLIE EILISH','KEVIN HART','ADELE','RYAN REYNOLDS','SABRINA CARPENTER']}
L=open(os.path.join(os.path.dirname(os.path.abspath(__file__)),'..','LOG.md')).read().lower();R=random.SystemRandom()
rows=[l for l in L.split('\n') if '| wheel-' in l];done={n for v in P.values() for n in v if 'wheel-'+re.sub(r'[^a-z0-9]+','-',n.lower()) in L}
kinds=list(P);last=[k for l in rows[-2:] for k in kinds if '| '+k+' |' in l];K=R.choice([k for k in kinds if k not in last and set(P[k])-done] or [k for k in kinds if set(P[k])-done])
W=R.choice([n for n in P[K] if n not in done]);o=[n for v in P.values() for n in v if n!=W];N=R.sample(o,7);i=R.randrange(8);N.insert(i,W)
print('KIND:',K);print('WINNER:',W);print('SLUG: wheel-'+re.sub(r'[^a-z0-9]+','-',W.lower()));print('NM=',N);print('WIN=',i,' (slice 0 is at the top at the start)')
