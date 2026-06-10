const sampleJson = {
    Code: '1',
    Message: 'Success',
    Vehicles_List: [
        {
            VehicleId: '243',
            VehicleNo: 'TS05ST0123',
            ClassName: 'Water cum Foam Tender ',
            IncidentID: '15428',
            DispatchStatusID: '1',
            InternalDispatchId: '',
            InternalDispatchTypeId: '',
            InternalDispatchType: '',
            InternalDispatchStatus: '',
            StationName: 'TecdatumStation',
            InternalDispatchStartDateTime: '',
            InternalDispatchEndDateTime: '',
            VehicleStartDatetime: '6/9/2026 8:05:21 PM',
            VehicleReturnedDatetime: '',
            IncidentRefNo: '20260609-15428',
            IncidentStatusID: '2',
            DispatchId: '17814',
            IncidentLatitude: '18.8713826',
            IncidentLongitude: '79.4443099',
            DispatchStatusType: 'Waiting for SFO to accept',
            IncidentLocation: 'Mancherial, Telangana, India',
            Latitude: '17.35943',
            Longitude: '78.47659',
            complexorBuildingName: 'Mancherial, Telangana, India',
            premisesType: '18',
            callername: 'testing',
            callerNumber: '7288853125'
        },
        {
            VehicleId: '244',
            VehicleNo: 'TS05ST1234',
            ClassName: 'Water Tender',
            IncidentID: '',
            DispatchStatusID: '',
            InternalDispatchId: '121',
            InternalDispatchTypeId: '2',
            InternalDispatchType: 'Petrol',
            InternalDispatchStatus: 'True',
            StationName: 'TecdatumStation',
            InternalDispatchStartDateTime: '6/9/2026 9:21:07 PM',
            InternalDispatchEndDateTime: '',
            VehicleStartDatetime: '',
            VehicleReturnedDatetime: '',
            IncidentRefNo: '',
            IncidentStatusID: '',
            DispatchId: '',
            IncidentLatitude: '',
            IncidentLongitude: '',
            DispatchStatusType: '',
            IncidentLocation: '',
            Latitude: '18.87957',
            Longitude: '79.44229',
            complexorBuildingName: '',
            premisesType: '',
            callername: '',
            callerNumber: ''
        }
    ]
};

function createPayload() {
    const json = (typeof pm !== 'undefined' && pm.response && pm.response.json)
        ? pm.response.json()
        : sampleJson;

    const list = json.Vehicles_List || [];

    return {
        code: json.Code || '',
        message: json.Message || '',
        total: list.length,
        hasVehicles: list.length > 0,
        'http://tecdatum.org/TSDRFSDservices/api/Fire/Get_SFO_VehicleDetails': list.map(v => ({
            VehicleNo: v.VehicleNo || 'N/A',
            ClassName: v.ClassName || 'N/A',
            StationName: v.StationName || 'N/A',
            IncidentID: v.IncidentID || 'N/A',
            DispatchStatusType: v.DispatchStatusType || 'N/A',
            IncidentLocation: v.IncidentLocation || 'N/A',
            VehicleStartDatetime: v.VehicleStartDatetime || 'N/A'
        }))
    };
}

pm.visualizer.set(template, createPayload());