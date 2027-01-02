"""python3 kit/daytype.py  -> prints WHEEL or TOWN for today in Central time. Days take turns; 2027-01-02 is a WHEEL day."""
import datetime,zoneinfo
d=datetime.datetime.now(zoneinfo.ZoneInfo('America/Chicago')).date()
print('WHEEL' if (d-datetime.date(2027,1,2)).days%2==0 else 'TOWN',d)
