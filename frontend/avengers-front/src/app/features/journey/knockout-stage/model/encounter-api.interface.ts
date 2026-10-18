export interface EncounterResponseApi {
  serverTime: string;
  success: boolean;
  responseMessage: ResponseMessageApi;
  data: EncounterDataApi;
}

export interface ResponseMessageApi {
  messageCode: string;
  message: string;
}

export interface EncounterDataApi {
  attemptId: string;
  encounters: EncounterApi[];
}

export interface EncounterApi {
  encounterId: string;
  stageId: string;
  stageCode: EncounterStageCode;
  groupId: string | null;
  teamAId: string;
  teamBId: string;
  winnerTeamId: string | null; 
  resolutionCode: string;
  rivalEncounter: boolean;
  results: EncounterResultApi[];
  damageByTeam: TeamDamageApi[];
}

export interface EncounterResultApi {
  teamId: string;
  resultCode: ResultCode;
}

export interface TeamDamageApi {
  teamId: string;
  damageDealt: number;
}

export type EncounterStageCode =
  | 'ROUND_OF_16'
  | 'QUARTERFINAL'
  | 'SEMIFINAL'
  | 'FINAL_STAGE';

export type ResultCode = 'WIN' | 'LOSS' | 'DRAW' | string;