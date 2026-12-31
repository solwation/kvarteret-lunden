---
description: Kör den gemensamma, modelloberoende orkestern med Lundens projektregler
argument-hint: "[område eller issuenummer; utan argument båda Lunden-repona]"
---

Starta orkestern för området: $ARGUMENTS.

Läs och följ `AGENTS.md`, `CLAUDE.md` och [.orchestra/project.md](../../.orchestra/project.md).
Följ läsanvisningarna i [kärnan](../../.orchestra/shared/ORCHESTRA.md) för en kökörning.
Läs [kösamordningen](../../.orchestra/shared/COORDINATION.md) till startmarkören och
följ [Issueflow](../../.orchestra/shared/ISSUE-WORKFLOW.md).
Använd [arbetsagentens korta uppdrag](../../.orchestra/shared/WORKER.md) vid delegering.
Starta eller återuppta körningen på den här datorn även när andra datorer kör samma
köer. Återanvänd samma lokala körning om den redan finns. Välj nästa startbara lediga
ärende enligt köordningen och den här datorns kapacitet. Befintliga anspråk och
färdiga överlämningar behåller sina ägare enligt [projektets ägarregel](../../.orchestra/project.md#active-claims-across-both-repositories)
och [integrationsöverlämning](../../.orchestra/project.md#integration-handoffs).
Svara på svenska. Projektpolicyn anger båda köerna, behörigheter, ansvar och tidsgränser.
Ändringsönskemål i chatten följer även [chattintaget](../../.orchestra/shared/ORCHESTRA.md#turn-chat-requests-into-work):
skapa/återanvänd ärenden. När agenten skapar/lägger till ett arbetsärende och ingen
orkester är aktiv startas samma kösession som detta kommando, även efter avslutad
tomgångsvakt. Vid sådant chattintag återanvänds en aktiv dirigent. Uttryckligt scope, enbart ett
avgränsat uppdrag/pass, uppskov eller stopp går före; ”skapa issue” ensam betyder
inte ”registrera bara, börja inte arbeta”. Följ projektpolicyns körläge och timers.
Arbeta autonomt. Pusha granskat och testat arbete till `main` utan att fråga, även från molnsessioner,
och avsluta aldrig med en fråga om att pusha eller fortsätta
([regeln](../../.orchestra/project.md#decide-and-keep-moving)).
Regeln om chattintag hanteras inom en aktiv agentsession och installerar ingen extern daemon.
