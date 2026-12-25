import { useMutation, useQuery,  useQueryClient } from "@tanstack/react-query";
import {LoginUser,
    RegisterUserApi,
    RegisterPetApi,
    GetAllVet,
    DeletePet,
    UpdatePet,
    GetAllAnimals,
    GetAllVisiters,
    GetAllVaccines,
    AddVisit,
    GetAllNotifications,
    AddNotification,
    GetAllUsers,
    UpdateVisit,
    AddVaccine,
    } from "./apiFetch";
import { useNavigate } from "react-router-dom";

function useLoginUser() {
    const Navigate=useNavigate();

    const {isLoading:IsloginUser, mutate:loginUser} = useMutation(
        {
            mutationFn: LoginUser,
            onError: async (err) => {
                console.log("err", err)
            },
            onSuccess: (data)=>{
                console.log(data);

                sessionStorage.setItem("token", data.token);
                sessionStorage.setItem("user", JSON.stringify(data.user));

                if(data.user.vet_id){
                    Navigate("/Doctor");
                }else{
                    Navigate("/User");
                }

            },
        }
    );

    return {IsloginUser, loginUser,};
}


function useRegisterUser() {
    const Navigate=useNavigate();

    const {isLoading:IsRegister, mutate:RegisterUser} = useMutation(
        {
            mutationFn: RegisterUserApi,
            onError: async (err) => {
                console.log("err", err)
            },
            onSuccess: (data)=>{
                console.log(data);
                Navigate("/Login");

            },
        }
    );

    return {IsRegister, RegisterUser};
}

function useRegisterPetApi() {
    const queryClient = useQueryClient();

    const { mutate:RegisterPet} = useMutation(
        {
            mutationFn: RegisterPetApi,
            onError: async (err) => {
                console.log("err", err)
            },
            onSuccess: (data)=>{

                queryClient.invalidateQueries({
                    queryKey: ["allAnimals"]
                });
                },
        }
    );

    return {RegisterPet};
}

function useGetAllVet() {
    const query = useQuery({
        queryKey: ['allVet'],
        queryFn: () => GetAllVet(),
        staleTime: 5 * 60 * 1000, 
        gcTime: 5 * 60 * 1000, 
        retry: (failureCount, error) => {
            return failureCount < 3;
        }
    });
    return query;
}

function useDeletePet() {

    const queryClient = useQueryClient();

    const { mutate:deletePet} = useMutation(
        {
            mutationFn: DeletePet,
            onError: async (err) => {
                console.log("err", err)
            },
            onSuccess: (data) => {
                console.log(data);
    
                queryClient.invalidateQueries({
                    queryKey: ["allAnimals"]
                });
            },
        }
    );

    return {deletePet};
}

function useUpdatePet() {

    const queryClient = useQueryClient();

    const { mutate:updatePet} = useMutation(
        {
            mutationFn: UpdatePet,
            onError: async (err) => {
                console.log("err", err)
            },
            onSuccess: (data) => {
                console.log(data);
    
                queryClient.invalidateQueries({
                    queryKey: ["allAnimals"]
                });
            },
        }
    );

    return {updatePet};
}


function useGetAllAnimals() {
    const query = useQuery({
        queryKey: ['allAnimals'],
        queryFn: () => GetAllAnimals(),
        staleTime: 0,
        refetchInterval: 30 * 1000, 
        gcTime: 5 * 60 * 1000, 
        retry: (failureCount, error) => {
            return failureCount < 3;
        }
    });
    return query;
}

function useGetAllVisiters() {
    const query = useQuery({
        queryKey: ['AllVisiters'],
        queryFn: () => GetAllVisiters(),
        staleTime: 0,
        refetchInterval: 30 * 1000, 
        gcTime: 5 * 60 * 1000, 
        retry: (failureCount, error) => {
            return failureCount < 3;
        }
    });
    return query;
}

function useGetAllVaccines() {
    const query = useQuery({
        queryKey: ['AllVaccines'],
        queryFn: () => GetAllVaccines(),
        staleTime: 0,
        refetchInterval: 30 * 1000, 
        gcTime: 5 * 60 * 1000, 
        retry: (failureCount, error) => {
            return failureCount < 3;
        }
    });
    return query;
}

function useAddVisit() {
    const queryClient = useQueryClient();
    const Navigate=useNavigate();

    const {isLoading:IsVisitng, mutate:SetVisit} = useMutation(
        {
            mutationFn: AddVisit,
            onError: async (err) => {
                console.log("err", err)
            },
            onSuccess: (data)=>{

                queryClient.invalidateQueries({
                    queryKey: ["AllVisiters"]
                });

                Navigate("/User/MyPets");

            },
        }
    );

    return {IsVisitng, SetVisit,};
}


function useGetAllNotifications() {
    const query = useQuery({
        queryKey: ['AllNotifications'],
        queryFn: () => GetAllNotifications(),
        staleTime: 5 * 60 * 1000, 
        gcTime: 5 * 60 * 1000, 
        retry: (failureCount, error) => {
            return failureCount < 3;
        }
    });
    return query;
}

function useAddNotification() {

    const queryClient = useQueryClient();

    const {isLoading:IsNotification, mutate:SetNotification} = useMutation(
        {
            mutationFn: AddNotification,

            onError: async (err) => {
                console.log("err", err)
            },

            onSuccess: (data) => {

                queryClient.invalidateQueries({
                    queryKey: ["AllNotifications"]
                });

            },
        }
    );

    return {IsNotification, SetNotification,};
}


function useGetAllUsers() {
    const query = useQuery({
        queryKey: ['AllUsers'],
        queryFn: () => GetAllUsers(),
        staleTime: 0,
        refetchInterval: 30 * 1000, 
        gcTime: 5 * 60 * 1000, 
        retry: (failureCount, error) => {
            return failureCount < 3;
        }
    });
    return query;
}


function useUpdateVisit() {

    const queryClient = useQueryClient();

    const { mutate:updateVisit, isPending:IsUpdatingVisit } = useMutation(
        {
            mutationFn: UpdateVisit,

            onError: async (err) => {
                console.log("err", err);
            },

            onSuccess: (data) => {
                console.log(data);

                queryClient.invalidateQueries({
                    queryKey: ["AllVisiters"]
                });
            },
        }
    );

    return {updateVisit, IsUpdatingVisit};
}


function useAddVaccine() {

    const queryClient = useQueryClient();

    const { mutate:addVaccine, isPending:IsAddingVaccine } = useMutation(
        {
            mutationFn: AddVaccine,

            onError: async (err) => {
                console.log("err", err);
            },

            onSuccess: (data) => {
                console.log(data);

                queryClient.invalidateQueries({
                    queryKey: ["AllVaccines"]
                });
            },
        }
    );

    return {addVaccine, IsAddingVaccine};
}



export {useLoginUser,
    useRegisterUser,
    useRegisterPetApi,
    useGetAllVet,
    useDeletePet,
    useUpdatePet,
    useGetAllAnimals,
    useGetAllVisiters,
    useGetAllVaccines,
    useAddVisit,
    useGetAllNotifications,
    useAddNotification,
    useGetAllUsers,
    useUpdateVisit,
    useAddVaccine,
};